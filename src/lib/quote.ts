// Quote form: the shape of an enquiry, the checks both the browser and the server run on
// it, and the browser side of sending it. The form posts to /api/quote
// (src/app/api/quote/route.ts), which checks it again, verifies the Cloudflare Turnstile
// token and then delivers it (src/lib/deliver-quote.ts).

export type JobType = "residential" | "commercial";

export type QuoteRequest = {
  name: string;
  phone: string;
  email: string;
  location: string;
  jobType: JobType;
  details: string;
};

/** What the browser posts: the enquiry plus the spam checks */
export type QuotePayload = QuoteRequest & {
  /** Honeypot field: people never see it, so anything in it means a bot */
  website: string;
  /** Time from first using the form to sending it (ms), to catch instant bot submissions.
   *  Measured in the browser so a fast or slow device clock can't throw it off. */
  elapsedMs: number;
  /** Cloudflare Turnstile token, empty when Turnstile isn't set up */
  turnstileToken: string;
};

export type QuoteResult = { ok: true } | { ok: false; error: string };

export type Field = "name" | "phone" | "email" | "location" | "details";
export type Errors = Partial<Record<Field, string>>;

/** Longest value the server accepts for each field */
const maxLength: Record<Field, number> = {
  name: 100,
  phone: 30,
  email: 254,
  location: 120,
  details: 5000,
};

export function validate(v: QuoteRequest): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please tell us your name.";
  const digits = v.phone.replace(/[^\d]/g, "");
  if (!digits) e.phone = "Please add a phone number so we can call you back.";
  else if (digits.length < 10 || digits.length > 13) e.phone = "That number doesn't look quite right.";
  if (!v.email.trim()) e.email = "Please add your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "That email address doesn't look quite right.";
  if (!v.location.trim()) e.location = "Please add a postcode or town.";
  if (v.details.trim().length < 10) e.details = "A sentence or two about the job helps us quote.";
  for (const f of Object.keys(maxLength) as Field[]) {
    if (!e[f] && v[f].length > maxLength[f]) e[f] = `Please keep this under ${maxLength[f]} characters.`;
  }
  return e;
}

export async function submitQuote(payload: QuotePayload): Promise<QuoteResult> {
  try {
    const res = await fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => null)) as QuoteResult | null;
    return data ?? { ok: false, error: "server" };
  } catch {
    return { ok: false, error: "network" };
  }
}
