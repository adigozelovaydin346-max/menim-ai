export async function onRequestPost(context) {
  try {
    const { message } = await context.request.json();
    const apiKey = context.env.GEMINI_API_KEY;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + apiKey,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: message }]
          }]
        })
      }
    );

    const data = await response.json();

    return Response.json({
      reply: data.candidates?.[0]?.content?.parts?.[0]?.text || "Cavab alınmadı."
    });

  } catch (error) {
    return Response.json({ reply: "Xəta baş verdi." }, { status: 500 });
  }
}
