const recipients = (process.env.PORTFOLIO_TO_EMAILS || "dishahingu3007@gmail.com,v.meet0503@gmail.com")
  .split(",")
  .map((email) => email.trim())
  .filter(Boolean);

const json = (data, status = 200) => Response.json(data, {
  status,
  headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
});

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return json({ error: "Use POST to send a message." }, 405);
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    if (!apiKey || !from) {
      return json({ error: "Email is not configured yet. Add the Resend API key and a verified sender address in Vercel settings." }, 503);
    }

    try {
      const data = await request.json();
      const name = typeof data.name === "string" ? data.name.trim() : "";
      const email = typeof data.email === "string" ? data.email.trim() : "";
      const message = typeof data.message === "string" ? data.message.trim() : "";
      if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !message || message.length > 5000) {
        return json({ error: "Please enter a name, valid email, and project message." }, 400);
      }

      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: recipients,
          reply_to: email,
          subject: `Portfolio project enquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nProject details:\n${message}`,
        }),
        signal: AbortSignal.timeout(12_000),
      });

      if (!resendResponse.ok) {
        const error = await resendResponse.json().catch(() => ({}));
        console.error("Resend rejected the email:", resendResponse.status, error.message || error.name || "unknown error");
        return json({ error: "The email service could not send your message. Please try again or contact me directly." }, 502);
      }

      return json({ sent: true });
    } catch (error) {
      const invalid = error instanceof SyntaxError;
      if (!invalid) console.error("Contact email failed:", error.message);
      return json({ error: invalid ? "Please enter valid form details." : "The email service is unavailable. Please try again or contact me directly." }, invalid ? 400 : 502);
    }
  },
};
