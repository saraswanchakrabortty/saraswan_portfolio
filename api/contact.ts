declare const process: {
  env: Record<string, string | undefined>;
};

interface VercelRequest {
  method?: string;
  body?: {
    name?: string;
    email?: string;
    message?: string;
  };
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const name = req.body?.name?.trim() ?? "";
  const email = req.body?.email?.trim() ?? "";
  const message = req.body?.message?.trim() ?? "";

  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ error: "Name, email, and message are required." });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res
      .status(400)
      .json({ error: "Please enter a valid email address." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail =
    process.env.CONTACT_TO_EMAIL || "csaraswan.professional@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio <contact@csaraswan.co.in>";

  if (!apiKey) {
    return res.status(503).json({
      error:
        "Mail service not configured yet. Add RESEND_API_KEY in Vercel Environment Variables.",
    });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[csaraswan.co.in] New message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    });

    if (!response.ok) {
      const errData = (await response.json().catch(() => ({}))) as {
        message?: string;
      };
      return res.status(502).json({
        error: errData.message || "Email provider rejected the request.",
      });
    }

    return res.status(200).json({
      ok: true,
      message: `Message delivered to Saraswan from ${name}.`,
    });
  } catch {
    return res
      .status(500)
      .json({ error: "Unexpected error while sending email." });
  }
}