import dotenv from "dotenv";

dotenv.config();

async function query(data) {
    if (typeof fetch !== "function") {
        throw new Error("Global fetch is not available. Use Node 18+.");
    }
    if (!process.env.HF_TOKEN) {
        throw new Error("HF_TOKEN is not set.");
    }

    const response = await fetch(
        "https://router.huggingface.co/v1/chat/completions",
        {
            headers: {
                Authorization: `Bearer ${process.env.HF_TOKEN}`,
                "Content-Type": "application/json",
            },
            method: "POST",
            body: JSON.stringify(data),
        }
    );

    const result = await response.json();
    if (!response.ok) {
        const message =
            result?.error?.message || `HF API error (${response.status})`;
        throw new Error(message);
    }

    return result;
}

export async function getAIResponse(prompt) {
    const response = await query({
        messages: [
            {
                role: "user",
                content: prompt,
            },
        ],
        model: "mistralai/Mistral-7B-Instruct-v0.2:featherless-ai",
        max_tokens: 2048,
    });

    const content = response?.choices?.[0]?.message?.content;
    if (!content) {
        throw new Error("No content returned from AI response.");
    }

    return content.trim();
}
