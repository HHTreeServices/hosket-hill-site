"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { site } from "@/data/site";
import { submitQuote, validate, type Errors, type Field, type JobType, type QuoteRequest } from "@/lib/quote";
import { BtnLabel } from "../BtnLabel";
import { useTurnstile } from "./useTurnstile";

const empty: QuoteRequest = {
  name: "",
  phone: "",
  email: "",
  location: "",
  jobType: "residential",
  details: "",
};

// Quote request form. Validates in the browser, then posts to /api/quote through submitQuote()
// in src/lib/quote.ts. Spam checks: a hidden honeypot field, the time
// since the form was first used, and Cloudflare Turnstile (useTurnstile), all checked again
// on the server.
export function QuoteForm({ defaultJobType = "residential" }: { defaultJobType?: JobType }) {
  const start: QuoteRequest = { ...empty, jobType: defaultJobType };
  const [values, setValues] = useState<QuoteRequest>(start);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [trap, setTrap] = useState(""); // honeypot: real people never see or fill this
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const {
    containerRef: turnstileRef,
    start: startTurnstile,
    getToken,
    reset: resetTurnstile,
    enabled: turnstileOn,
    shown: turnstileShown,
    passed: turnstilePassed,
  } = useTurnstile();
  const sending = status === "sending";
  // Cloudflare wants a tick before it will pass this person: say so on the button
  const waitingForTick = sending && turnstileShown && !turnstilePassed;
  const [failure, setFailure] = useState<"turnstile" | "other">("other");
  // When the form was first used; falls back to when it appeared on screen. Both are read
  // from the same clock as the send time, so only the gap between them reaches the server.
  const startedAt = useRef<number | null>(null);
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);
  const firstUse = () => {
    startedAt.current ??= Date.now();
    startTurnstile();
  };

  const set = <K extends keyof QuoteRequest>(key: K, value: QuoteRequest[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key as Field]) setErrors(validate(next));
  };

  const blur = (key: Field) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, phone: true, email: true, location: true, details: true });
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (trap) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    const turnstileToken = await getToken();
    const result = await submitQuote({
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      website: trap,
      elapsedMs: Date.now() - (startedAt.current ?? shownAt.current),
      turnstileToken,
    });
    if (!result.ok) {
      // Each token works once, so get a fresh one ready for the next try
      resetTurnstile();
      setFailure(result.error === "turnstile" ? "turnstile" : "other");
    }
    setStatus(result.ok ? "sent" : "failed");
    if (result.ok) requestAnimationFrame(() => sentRef.current?.focus());
  };

  if (status === "sent") {
    const first = values.name.trim().split(/\s+/)[0];
    return (
      <div ref={sentRef} tabIndex={-1} className="outline-none" role="status">
        <p className="dot-label text-forest-700">Enquiry sent</p>
        {/* Heading only, nothing after it */}
        <h2 className="h-section mt-4 text-forest-800">Thanks{first ? `, ${first}` : ""}</h2>
      </div>
    );
  }

  const err = (key: Field) => (touched[key] ? errors[key] : undefined);

  return (
    <form ref={formRef} onSubmit={onSubmit} onFocus={firstUse} onInput={firstUse} noValidate aria-describedby={`${id}-req`}>
      <h2 className="font-display text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-forest-800 sm:text-[2rem]">
        Request a free quote
      </h2>
      <p id={`${id}-req`} className="mt-2 text-ink-soft">
        {/* DRAFT */}
        Takes about a minute. Fields marked <span className="text-rust">*</span> are needed.
      </p>

      {/* Job type: two square options, residential first */}
      <fieldset className="mt-8">
        <legend className="field-label">What kind of job is it?</legend>
        <div className="mt-2 grid grid-cols-2 overflow-hidden rounded-[0.625rem] border border-ink/18">
          {(["residential", "commercial"] as const).map((t) => {
            const on = values.jobType === t;
            return (
              <label
                key={t}
                className={`flex cursor-pointer items-center justify-center gap-2 px-3 py-3.5 text-center font-display font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-amber ${
                  on ? "bg-forest-800 text-cream" : "bg-cream text-forest-800 hover:bg-cream-3/50"
                }`}
              >
                <input
                  type="radio"
                  name="jobType"
                  value={t}
                  checked={on}
                  onChange={() => set("jobType", t)}
                  className="sr-only"
                />
                {t === "residential" ? "Home or garden" : "Commercial site"}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <TextField
          id={`${id}-name`}
          name="name"
          label="Your name"
          autoComplete="name"
          value={values.name}
          error={err("name")}
          onChange={(v) => set("name", v)}
          onBlur={() => blur("name")}
        />
        <TextField
          id={`${id}-phone`}
          name="phone"
          label="Phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          value={values.phone}
          error={err("phone")}
          onChange={(v) => set("phone", v)}
          onBlur={() => blur("phone")}
        />
        <TextField
          id={`${id}-email`}
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={values.email}
          error={err("email")}
          onChange={(v) => set("email", v)}
          onBlur={() => blur("email")}
        />
        <TextField
          id={`${id}-location`}
          name="location"
          label="Postcode or town"
          autoComplete="postal-code"
          placeholder="e.g. CA3 or Penrith"
          value={values.location}
          error={err("location")}
          onChange={(v) => set("location", v)}
          onBlur={() => blur("location")}
        />
      </div>

      <div className="mt-6">
        <label htmlFor={`${id}-details`} className="field-label">
          Tell us about the job <span aria-hidden="true" className="text-rust">*</span>
        </label>
        <textarea
          id={`${id}-details`}
          name="details"
          rows={5}
          placeholder="Details on the job" /* kept short so the form feels quick */
          value={values.details}
          onChange={(e) => set("details", e.target.value)}
          onBlur={() => blur("details")}
          aria-required="true"
          aria-invalid={err("details") ? true : undefined}
          aria-describedby={err("details") ? `${id}-details-error` : undefined}
          className="field-input"
        />
        <FieldError id={`${id}-details-error`}>{err("details")}</FieldError>
      </div>

      {/* Honeypot for spam bots, hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </div>

      {/* Cloudflare Turnstile: empty for most people, a checkbox only when Cloudflare needs one */}
      {turnstileOn && <div ref={turnstileRef} className={turnstileShown ? "mt-6" : undefined} />}

      {status === "failed" && (
        <p role="alert" className="mt-6 rounded-[0.625rem] border border-rust/40 bg-rust/5 px-4 py-3 text-ink">
          {/* DRAFT */}
          {failure === "turnstile"
            ? "Sorry, we couldn't confirm you're not a spam bot. Please try sending again, or call us on "
            : "Sorry, that didn't send. Please try again, or call us on "}
          <a href={`tel:${site.phoneTel}`} className="font-semibold underline underline-offset-4">
            {site.phone}
          </a>
          .
        </p>
      )}

      <button type="submit" disabled={sending} className="btn btn-amber mt-8 w-full sm:w-auto disabled:opacity-70">
        {/* DRAFT */}
        <BtnLabel>{waitingForTick ? "Tick the box above to send" : sending ? "Sending..." : "Send enquiry"}</BtnLabel>
      </button>
      <p aria-live="polite" className="sr-only">
        {waitingForTick ? "Please tick Verify you are human above. Your enquiry will send once it's ticked." : ""}
      </p>
    </form>
  );
}

function TextField({
  id,
  name,
  label,
  value,
  error,
  onChange,
  onBlur,
  type = "text",
  ...rest
}: {
  id: string;
  name: Field;
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  type?: string;
  autoComplete?: string;
  inputMode?: "tel";
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} <span aria-hidden="true" className="text-rust">*</span>
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-required="true"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field-input"
        {...rest}
      />
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-rust">
      {children}
    </p>
  );
}
