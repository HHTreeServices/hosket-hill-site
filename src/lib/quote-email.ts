import type { QuoteRequest } from "./quote";

// The email Joe receives for each quote request: a subject he can scan in his inbox, then
// the details in a plain layout that reads well on a phone. Plain text and HTML versions.
// Kept free of other imports so it can be checked on its own.

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function buildQuoteEmail(q: QuoteRequest, sentAt = new Date()) {
  const job = q.jobType === "commercial" ? "Commercial site" : "Home or garden";
  const when = sentAt.toLocaleString("en-GB", {
    timeZone: "Europe/London",
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
  const tel = q.phone.replace(/[^\d+]/g, "");

  const subject = `Quote request: ${q.name}, ${q.location} (${job.toLowerCase()})`;

  const rows: [string, string][] = [
    ["Name", q.name],
    ["Phone", q.phone],
    ["Email", q.email],
    ["Postcode or town", q.location],
    ["Job type", job],
  ];

  const text = [
    `New quote request from the website, ${when}.`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "About the job:",
    q.details,
    "",
    "Reply to this email to answer them directly.",
  ].join("\n");

  const cell = "padding:6px 16px 6px 0;vertical-align:top";
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#1a1f1c;max-width:560px">
<p style="margin:0 0 16px">New quote request from the website, ${escape(when)}.</p>
<table style="border-collapse:collapse;margin:0 0 20px">
${rows
  .map(([k, v]) => {
    const value =
      k === "Phone"
        ? `<a href="tel:${escape(tel)}" style="color:#11332b">${escape(v)}</a>`
        : k === "Email"
          ? `<a href="mailto:${escape(v)}" style="color:#11332b">${escape(v)}</a>`
          : escape(v);
    return `<tr><td style="${cell};color:#4b544e">${k}</td><td style="${cell};font-weight:bold">${value}</td></tr>`;
  })
  .join("\n")}
</table>
<p style="margin:0 0 6px;color:#4b544e">About the job</p>
<p style="margin:0 0 20px;white-space:pre-wrap">${escape(q.details)}</p>
<p style="margin:0;color:#4b544e;font-size:13px">Reply to this email to answer them directly.</p>
</div>`;

  return { subject, text, html };
}
