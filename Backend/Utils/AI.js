// Any chat model served by the Hugging Face router. Override with HF_MODEL.
const MODEL = process.env.HF_MODEL || "meta-llama/Llama-3.1-8B-Instruct";
const MAX_HISTORY_MESSAGES = 12;

async function query(data) {
    if (!process.env.HF_TOKEN) {
        throw new Error("HF_TOKEN is not set.");
    }

    const response = await fetch("https://router.huggingface.co/v1/chat/completions", {
        headers: {
            Authorization: `Bearer ${process.env.HF_TOKEN}`,
            "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify(data),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
        const message = result?.error?.message || `HF API error (${response.status})`;
        throw new Error(message);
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
        .map(({ role, content }) => ({ role, content }));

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
        throw new Error("No content returned from AI response.");
    }

    return content.trim();
}
