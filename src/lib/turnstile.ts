// Cloudflare Turnstile check on the server. The widget in the form gives
// the browser a single-use token, valid for five minutes; this asks Cloudflare whether it
// is genuine. Keys live in Vercel's environment variables:
//   NEXT_PUBLIC_TURNSTILE_SITE_KEY  the widget's site key (public, used in the browser)
//   TURNSTILE_SECRET_KEY            the widget's secret key (server only)
// Cloudflare's test keys (see .env.example) work on localhost and any preview address.

type TurnstileCheck = "passed" | "failed" | "not-configured";

export async function verifyTurnstile(token: string, ip: string | null): Promise<TurnstileCheck> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return "not-configured";
  if (!token || token.length > 2048) return "failed";
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!data.success) console.warn("Turnstile check failed:", data["error-codes"]);
    return data.success ? "passed" : "failed";
  } catch (err) {
    console.error("Turnstile check could not reach Cloudflare:", err);
    return "failed";
  }
}
