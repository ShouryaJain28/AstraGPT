
import "dotenv/config";

const getOpenAIAPIResponse = async (message, history = []) => {

    if (!process.env.GROQ_API_KEY) {
        throw new Error("GROQ_API_KEY is missing from .env file");
    }

    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
        },
        body: JSON.stringify({
            model: "openai/gpt-oss-20b",
            messages: [
                ...history
                    .filter(item => item.role === "user" || item.role === "assistant")
                    .slice(-20)
                    .map(item => ({
                        role: item.role,
                        content: item.content
                    })),
                {
                    role: "user",
                    content: message
                }
            ]
        })
    };

    try {
        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            options
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data?.error?.message || `Groq API Error: ${response.status}`
            );
        }

        const reply = data?.choices?.[0]?.message?.content;

        if (!reply) {
            throw new Error("Groq returned an empty response");
        }

        return reply;

    } catch (err) {
        console.error("Groq API Error:", err.message);
        throw err;
    }
};

export default getOpenAIAPIResponse;
