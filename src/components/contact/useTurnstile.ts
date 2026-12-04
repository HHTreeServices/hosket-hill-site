"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Cloudflare Turnstile in the browser. Cloudflare's script loads only
// once someone starts filling in the form, so people just browsing the service pages don't
// load it. Rendered with appearance "interaction-only": most people never see anything, and
// a checkbox appears only when Cloudflare isn't sure. Without NEXT_PUBLIC_TURNSTILE_SITE_KEY
// it does nothing and getToken() returns "".

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
const scriptSrc = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

let scriptPromise: Promise<void> | null = null;
function loadScript() {
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = scriptSrc;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      scriptPromise = null;
      reject(new Error("Turnstile script failed to load"));
    };
    document.head.appendChild(s);
  });
  return scriptPromise;
}

export function useTurnstile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const token = useRef("");
  const waiters = useRef<((t: string) => void)[]>([]);
  const [started, setStarted] = useState(false);
  // True once Cloudflare shows its checkbox, so the form only makes room for it then
  const [shown, setShown] = useState(false);
  const shownRef = useRef(false);
  // True while there's a valid token, so the form can tell people to tick the box
  const [passed, setPassed] = useState(false);

  const settle = (t: string) => {
    token.current = t;
    setPassed(Boolean(t));
    waiters.current.splice(0).forEach((w) => w(t));
  };

  useEffect(() => {
    if (!started || !siteKey) return;
    let cancelled = false;
    loadScript()
      .then(() => {
        const el = containerRef.current;
        if (cancelled || !el || !window.turnstile || widgetId.current) return;
        widgetId.current = window.turnstile.render(el, {
          sitekey: siteKey,
          action: "quote",
          appearance: "interaction-only",
          theme: "light",
          size: "flexible",
          callback: (t: string) => settle(t),
          "expired-callback": () => {
            token.current = "";
            setPassed(false);
          },
          "error-callback": () => settle(""),
          "before-interactive-callback": () => {
            shownRef.current = true;
            setShown(true);
          },
        });
      })
      .catch(() => settle(""));
    return () => {
      cancelled = true;
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [started]);

  /** Call on the form's first focus or input */
  const start = useCallback(() => setStarted(true), []);

  /**
   * The current token. If it isn't ready, waits for Cloudflare: up to 15 seconds for the
   * invisible check, or up to 3 minutes once the checkbox is showing, so the enquiry sends
   * as soon as it's ticked. Gives "" if it times out, which the server then rejects.
   */
  const getToken = useCallback(async () => {
    if (!siteKey) return "";
    setStarted(true);
    if (token.current) return token.current;
    return new Promise<string>((resolve) => {
      const since = Date.now();
      const waiter = (t: string) => {
        clearInterval(timer);
        resolve(t);
      };
      const timer = setInterval(() => {
        if (Date.now() - since < (shownRef.current ? 180_000 : 15_000)) return;
        waiters.current = waiters.current.filter((w) => w !== waiter);
        waiter("");
      }, 500);
      waiters.current.push(waiter);
    });
  }, []);

  /** Tokens are single use: get a fresh one after each send */
  const reset = useCallback(() => {
    token.current = "";
    setPassed(false);
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }, []);

  return { containerRef, start, getToken, reset, shown, passed, enabled: Boolean(siteKey) };
}
