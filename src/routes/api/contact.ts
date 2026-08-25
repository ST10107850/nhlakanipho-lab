import { createFileRoute } from "@tanstack/react-router";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
};

const attempts = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

function json(data: Record<string, unknown>, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function getClientIp(request: Request) {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    attempts.set(ip, recent);
    return true;
  }

  recent.push(now);
  attempts.set(ip, recent);
  return false;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const requestUrl = new URL(request.url);
        const origin = request.headers.get("origin");

        if (origin && origin !== requestUrl.origin) {
          return json({ error: "Invalid request origin." }, 403);
        }

        if (isRateLimited(getClientIp(request))) {
          return json(
            { error: "Too many messages. Please wait a few minutes and try again." },
            429,
          );
        }

        let body: ContactPayload;
        try {
          body = (await request.json()) as ContactPayload;
        } catch {
          return json({ error: "Invalid request body." }, 400);
        }

        const name = typeof body.name === "string" ? body.name.trim() : "";
        const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
        const message = typeof body.message === "string" ? body.message.trim() : "";
        const website = typeof body.website === "string" ? body.website.trim() : "";

        // Bots commonly fill hidden fields. Return success without sending so they cannot adapt.
        if (website) {
          return json({ success: true });
        }

        if (name.length < 2 || name.length > 80) {
          return json({ error: "Please enter a valid name." }, 400);
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
          return json({ error: "Please enter a valid email address." }, 400);
        }

        if (message.length < 10 || message.length > 5000) {
          return json({ error: "Your message must be between 10 and 5,000 characters." }, 400);
        }

        const apiKey = process.env.RESEND_API_KEY;
        const recipient = process.env.CONTACT_EMAIL;
        const sender = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

        if (!apiKey || !recipient) {
          console.error("Contact endpoint is missing RESEND_API_KEY or CONTACT_EMAIL.");
          return json({ error: "Messaging is temporarily unavailable. Please email me directly." }, 503);
        }

        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: sender,
            to: [recipient],
            reply_to: email,
            subject: `Portfolio message from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
            html: `<h2>New portfolio message</h2><p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Message:</strong></p><p>${escapeHtml(message).replaceAll("\n", "<br>")}</p>`,
          }),
        });

        if (!response.ok) {
          console.error("Resend rejected a contact message:", response.status, await response.text());
          return json({ error: "The message could not be sent. Please try again later." }, 502);
        }

        return json({ success: true });
      },
    },
  },
});
