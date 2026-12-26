interface RateLimitOutcome {
  success: boolean;
}

interface RateLimitBinding {
  limit(options: { key: string }): Promise<RateLimitOutcome>;
}

interface Env {
  RESEND_API_KEY: string;
  TURNSTILE_SECRET_KEY?: string;
  ALLOWED_ORIGINS?: string;
  TO_EMAIL: string;
  FROM_EMAIL: string;
  CONTACT_RATE_LIMITER?: RateLimitBinding;
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  projectType?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
  elapsedMs?: unknown; // Minimum human fill-time trap
  turnstileToken?: unknown;
}

const MAX_BODY_BYTES = 10_000;
const MIN_HUMAN_ELAPSED_MS = 2_500;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseAllowedOrigins(raw: string | undefined): string[] {
  return (raw ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function buildCorsHeaders(origin: string | null): Headers {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    Vary: "Origin",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "X-Content-Type-Options": "nosniff",
  });
  if (origin) {
    headers.set("Access-Control-Allow-Origin", origin);
  }
  return headers;
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  origin: string | null
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: buildCorsHeaders(origin),
  });
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function verifyTurnstile(
  secretKey: string,
  token: string,
  remoteIp: string | null
): Promise<boolean> {
  const body = new URLSearchParams({
    secret: secretKey,
    response: token,
  });
  if (remoteIp) {
    body.set("remoteip", remoteIp);
  }

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    }
  );

  if (!response.ok) return false;
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");
    const allowedOrigins = parseAllowedOrigins(env.ALLOWED_ORIGINS);
    const isAllowedOrigin = origin !== null && allowedOrigins.includes(origin);

    if (request.method === "OPTIONS") {
      if (!isAllowedOrigin) {
        return new Response(null, { status: 403 });
      }
      return new Response(null, {
        status: 204,
        headers: buildCorsHeaders(origin),
      });
    }

    if (request.method !== "POST") {
      return jsonResponse({ ok: false, error: "method_not_allowed" }, 405, null);
    }

    if (!isAllowedOrigin) {
      return jsonResponse({ ok: false, error: "forbidden_origin" }, 403, null);
    }

    // 1. Per-IP Rate Limiting (5 requests / 60s via Cloudflare Rate Limiting binding)
    const clientIp = request.headers.get("CF-Connecting-IP");
    if (env.CONTACT_RATE_LIMITER) {
      const { success } = await env.CONTACT_RATE_LIMITER.limit({
        key: clientIp ?? "unknown",
      });
      if (!success) {
        return jsonResponse({ ok: false, error: "rate_limited" }, 429, origin);
      }
    }

    // 2. Content-Type & payload size guard
    const contentType = request.headers.get("Content-Type") ?? "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return jsonResponse(
        { ok: false, error: "unsupported_media_type" },
        415,
        origin
      );
    }

    const contentLength = Number(request.headers.get("Content-Length") ?? "0");
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: "payload_too_large" }, 413, origin);
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: "payload_too_large" }, 413, origin);
    }

    let payload: ContactPayload;
    try {
      payload = JSON.parse(rawBody) as ContactPayload;
    } catch {
      return jsonResponse({ ok: false, error: "invalid_json" }, 400, origin);
    }

    // 3. Silent bot traps: honeypot + impossibly fast fill time
    if (typeof payload.website === "string" && payload.website.trim().length > 0) {
      return jsonResponse({ ok: true }, 200, origin);
    }

    if (
      typeof payload.elapsedMs === "number" &&
      Number.isFinite(payload.elapsedMs) &&
      payload.elapsedMs < MIN_HUMAN_ELAPSED_MS
    ) {
      return jsonResponse({ ok: true }, 200, origin);
    }

    // 4. Optional (recommended) Cloudflare Turnstile verification
    if (env.TURNSTILE_SECRET_KEY) {
      const token =
        typeof payload.turnstileToken === "string"
          ? payload.turnstileToken.trim()
          : "";
      if (!token) {
        return jsonResponse({ ok: false, error: "captcha_required" }, 400, origin);
      }
      const validCaptcha = await verifyTurnstile(
        env.TURNSTILE_SECRET_KEY,
        token,
        clientIp
      );
      if (!validCaptcha) {
        return jsonResponse({ ok: false, error: "captcha_failed" }, 400, origin);
      }
    }

    // 5. Strict input validation & header-injection stripping
    const name =
      typeof payload.name === "string" ? stripHeaderBreaks(payload.name) : "";
    const email =
      typeof payload.email === "string" ? stripHeaderBreaks(payload.email) : "";
    const projectType =
      typeof payload.projectType === "string"
        ? stripHeaderBreaks(payload.projectType)
        : "Contatto";
    const message =
      typeof payload.message === "string" ? payload.message.trim() : "";

    if (name.length < 2 || name.length > 120) {
      return jsonResponse({ ok: false, error: "invalid_name" }, 400, origin);
    }
    if (!EMAIL_REGEX.test(email) || email.length > 254) {
      return jsonResponse({ ok: false, error: "invalid_email" }, 400, origin);
    }
    if (projectType.length === 0 || projectType.length > 80) {
      return jsonResponse({ ok: false, error: "invalid_subject" }, 400, origin);
    }
    if (message.length < 15 || message.length > 3000) {
      return jsonResponse({ ok: false, error: "invalid_message" }, 400, origin);
    }

    if (!env.RESEND_API_KEY) {
      return jsonResponse({ ok: false, error: "server_misconfigured" }, 500, origin);
    }

    // 6. Send email via Resend REST API
    const subject = `[Blue Canvas Design] ${projectType} — ${name}`;
    const textBody = [
      `Nome: ${name}`,
      `Email: ${email}`,
      `Oggetto: ${projectType}`,
      "",
      message,
    ].join("\n");

    const htmlBody = `<!doctype html>
<html lang="it">
  <body style="margin:0;padding:24px;background:#f4f3ee;color:#151515;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d8d7d1;padding:24px;">
      <p style="margin:0 0 12px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#c63310;">Blue Canvas Design — Nuovo messaggio</p>
      <h1 style="margin:0 0 18px;font-size:20px;line-height:1.25;">${escapeHtml(projectType)}</h1>
      <table style="width:100%;border-collapse:collapse;margin-bottom:18px;font-size:14px;">
        <tr>
          <td style="padding:6px 0;color:#575752;width:90px;">Nome</td>
          <td style="padding:6px 0;font-weight:600;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#575752;">Email</td>
          <td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#c63310;">${escapeHtml(email)}</a></td>
        </tr>
      </table>
      <div style="border-top:1px solid #d8d7d1;padding-top:16px;font-size:15px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
    </div>
  </body>
</html>`;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.FROM_EMAIL,
        to: [env.TO_EMAIL],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendResponse.ok) {
      const errText = await resendResponse.text();
      console.error("Resend API error:", resendResponse.status, errText);
      return jsonResponse({ ok: false, error: "send_failed" }, 502, origin);
    }

    return jsonResponse({ ok: true }, 200, origin);
  },
};

export default worker;
