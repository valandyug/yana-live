export default async function handler(req, res) {

  // Only POST requests allowed
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  try {
    // Get user message
    const { message } = req.body;

    // Talk to OpenAI
    const openaiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.XWd96tGrhmNthRppPUpwIJ4_e_nBgxGWOoJyJKzMMoUJYCXoj1fgsXM0M7A-Lyur9b_tLDsLkcT3BlbkFJ0c-479rip8tzZ6bhOGUvM8Jm5fdoCMYPDy-JuFXF-10g3u1mStTs-KIEgZHtgp4TH1P8mAUokA}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are YANA, a soft emotional companion." },
          { role: "user", content: message }
        ]
      })
    });

    const data = await openaiResponse.json();

    // If OpenAI did not give reply
    if (!data.choices || !data.choices[0]) {
      return res.status(500).json({ reply: "YANA backend: No reply from OpenAI." });
    }

    // Send YANA reply to frontend
    return res.status(200).json({
      reply: data.choices[0].message.content
    });

  } catch (error) {
    console.error("Server error:", error);
    return res.status(500).json({
      reply: "YANA server crashed."
    });
  }
}
