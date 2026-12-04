import { site } from "@/data/site";
import type { QuoteRequest } from "./quote";
import { buildQuoteEmail } from "./quote-email";

// Sends a checked enquiry to Hosket Hill through Resend. Settings live
// in Vercel's environment variables (see .env.example):
//   RESEND_API_KEY    the Resend API key (sending access)
//   QUOTE_TO_EMAIL    where enquiries go (defaults to site.email, info@)
//   QUOTE_FROM_EMAIL  the sender, e.g. "Hosket Hill website <quotes@send.hoskethilltreeservices.com>"
// Until Joe's domain is verified in Resend, the sender is Resend's onboarding@resend.dev,
// which only delivers to the Resend account's own email, so QUOTE_TO_EMAIL is Kestrel's for now.
// Replies go straight to the customer (reply_to).
// [PLACEHOLDER: Resend key] Without RESEND_API_KEY it only logs the enquiry and reports
// success, so the form can be tried on a preview. The site must not launch without it.

export async function deliverQuote(quote: QuoteRequest): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("RESEND_API_KEY is not set, so this enquiry was not emailed:", quote);
    return true;
  }

  const { subject, text, html } = buildQuoteEmail(quote);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.QUOTE_FROM_EMAIL || `${site.shortName} website <onboarding@resend.dev>`,
        to: [process.env.QUOTE_TO_EMAIL || site.email],
        reply_to: quote.email,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error("Resend refused the quote email:", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("Could not reach Resend:", err);
    return false;
  }
}
