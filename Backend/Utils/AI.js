// Any chat model served by the Hugging Face router. Override with HF_MODEL.
const MODEL = process.env.HF_MODEL || "meta-llama/Llama-3.1-8B-Instruct";
// Any OpenAI-compatible chat completions endpoint. Defaults to the HF router.
const BASE_URL = (process.env.HF_BASE_URL || "https://router.huggingface.co/v1").replace(/\/+$/, "");
const MAX_HISTORY_MESSAGES = 12;
const REQUEST_TIMEOUT_MS = 60_000;

/**
 * Failure talking to the model provider. `code` tells the route which
 * message to show:
 *   quota   - out of credits or rate-limited by the provider (402/429)
 *   timeout - no answer within REQUEST_TIMEOUT_MS
 *   config  - token missing or rejected (401/403), or model unavailable (400/404)
 *   upstream - anything else
 */
export class AIError extends Error {
    constructor(message, { status, code }) {
        super(message);
        this.name = "AIError";
        this.status = status;
        this.code = code;
    }
}

const codeForStatus = (status) => {
    if (status === 402 || status === 429) return "quota";
    if ([400, 401, 403, 404].includes(status)) return "config";
    return "upstream";
};

async function query(data) {
    if (!process.env.HF_TOKEN) {
        throw new AIError("HF_TOKEN is not set.", { code: "config" });
    }

    let response;
    try {
        response = await fetch(`${BASE_URL}/chat/completions`, {
            headers: {
                Authorization: `Bearer ${process.env.HF_TOKEN}`,
                "Content-Type": "application/json",
            },
            method: "POST",
            body: JSON.stringify(data),
            signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        });
    } catch (err) {
        if (err?.name === "TimeoutError") {
            throw new AIError("AI provider timed out.", { code: "timeout" });
        }
        throw new AIError(`AI provider unreachable: ${err.message}`, { code: "upstream" });
    }

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
        const detail = result?.error?.message || result?.error || `HTTP ${response.status}`;
        throw new AIError(`AI provider error (${response.status}): ${detail}`, {
            status: response.status,
            code: codeForStatus(response.status),
        });
    }

    return result;
}

/**
 * Sends the recent conversation to the model so it can answer with context.
 * `history` is an array of { role: "user" | "assistant", content } ending
 * with the user's latest message.
 */
export async function getAIResponse(history) {
    let messages = history
        .slice(-MAX_HISTORY_MESSAGES)
        .map((m) => ({ role: m.role, content: m.content }));

    // Chat templates expect the conversation to start with a user turn.
    while (messages.length && messages[0].role !== "user") {
        messages = messages.slice(1);
    }

    const response = await query({
        messages,
        model: MODEL,
        max_tokens: 2048,
    });

    const content = response?.choices?.[0]?.message?.content;
    if (!content) {
        throw new AIError("AI provider returned an empty answer.", { code: "upstream" });
    }

    return content.trim();
}
