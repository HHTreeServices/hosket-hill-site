import { deliverQuote } from "@/lib/deliver-quote";
import { validate, type JobType, type QuotePayload, type QuoteResult } from "@/lib/quote";
import { verifyTurnstile } from "@/lib/turnstile";

// Receives the quote form (src/components/contact/QuoteForm.tsx). Every check the browser
// makes is repeated here, since anyone can post to this address directly:
//   1. a hidden honeypot field that only bots fill in
//   2. a minimum time between first using the form and sending it
//   3. the same field checks as the form, plus maximum lengths
//   4. Cloudflare Turnstile (src/lib/turnstile.ts)
// Then the enquiry goes to deliverQuote() (src/lib/deliver-quote.ts).

/** Faster than this from first keystroke to send, it's a script, not a person */
const minFillMs = 3000;

function reply(result: QuoteResult, status = 200) {
  return Response.json(result, { status });
}

const str = (v: unknown) => (typeof v === "string" ? v : "");
/** One-line fields: line breaks and other control characters become spaces (they end up
 *  in the email subject) */
const line = (v: unknown) => str(v).replace(/[\u0000-\u001f\u007f]+/g, " ").trim();

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) return reply({ ok: false, error: "too-large" }, 413);

  let raw: Partial<Record<keyof QuotePayload, unknown>>;
  try {
    raw = await request.json();
  } catch {
    return reply({ ok: false, error: "bad-request" }, 400);
  }
  if (!raw || typeof raw !== "object") return reply({ ok: false, error: "bad-request" }, 400);

  const quote = {
    name: line(raw.name),
    phone: line(raw.phone),
    email: line(raw.email),
    location: line(raw.location),
    jobType: (raw.jobType === "commercial" ? "commercial" : "residential") as JobType,
    details: str(raw.details).trim(),
  };

  // Bots that fill the honeypot are told it worked, so they don't try another way in
  if (str(raw.website)) return reply({ ok: true });

  const elapsedMs = Number(raw.elapsedMs);
  if (!Number.isFinite(elapsedMs) || elapsedMs < minFillMs) {
    return reply({ ok: false, error: "too-fast" }, 400);
  }

  if (Object.keys(validate(quote)).length > 0) return reply({ ok: false, error: "invalid" }, 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
  const check = await verifyTurnstile(str(raw.turnstileToken), ip);
  if (check === "failed") return reply({ ok: false, error: "turnstile" }, 400);
  if (check === "not-configured") {
    // [PLACEHOLDER: Turnstile keys] Allowed until the keys are added in Vercel
    console.warn("Turnstile keys are not set, so this enquiry was not checked for bots.");
  }

  const sent = await deliverQuote(quote);
  return sent ? reply({ ok: true }) : reply({ ok: false, error: "delivery" }, 502);
}
