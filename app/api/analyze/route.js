export async function POST(req) {
  try {
    const { idea } = await req.json();

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: `Analyze this product idea and give clearly:

Trade-offs:
- ...

Feature Priorities:
- Must-have:
- Nice-to-have:

Architecture:
- Type:
- Reason:

Explanation:

Idea: ${idea}`
          }
        ]
      })
    });

    const data = await response.json();
    console.log("GROQ RESPONSE:", data);

    // ✅ Safe extraction
    const text = data?.choices?.[0]?.message?.content || "";

    if (!text) {
      return Response.json({
        result: {
          tradeoffs: "",
          priorities: "",
          architecture: "",
          explanation: "No response from AI"
        }
      });
    }

    // ✅ Parsing
    const tradeoffs =
      text.split("Trade-offs:")[1]?.split("Feature")[0] || "";

    const priorities =
      text.split("Feature")[1]?.split("Architecture")[0] || "";

    const architecture =
      text.split("Architecture:")[1]?.split("Explanation")[0] || "";

    const explanation =
      text.split("Explanation:")[1] || text;

    return Response.json({
      result: {
        tradeoffs: tradeoffs.trim(),
        priorities: priorities.trim(),
        architecture: architecture.trim(),
        explanation: explanation.trim()
      }
    });

  } catch (error) {
    return Response.json({
      result: {
        tradeoffs: "",
        priorities: "",
        architecture: "",
        explanation: "Error: " + error.message
      }
    });
  }
}