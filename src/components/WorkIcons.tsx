import type { ReactNode } from "react";

// Line icons for the "why" points and service cards, replacing the 01/02/03 numbers on
// lists that aren't a sequence. Drawn for this site rather than taken
// from a stock set: 24px grid, 1.6 stroke, round ends, no circle behind them. Colour
// comes from the text colour, so they sit in amber on dark bands and forest on cream.

const paths = {
  truck: (
    <>
      <path d="M2.5 6.5h10.5v9.5H2.5z" />
      <path d="M13 9.5h4l3.5 3.5v3H13" />
      <circle cx="6.5" cy="17.5" r="1.9" />
      <circle cx="16.5" cy="17.5" r="1.9" />
    </>
  ),
  crane: (
    <>
      {/* Mobile crane: truck, boom and hook (redrawn 8 Nov 2026: the mast version read as a gallows) */}
      <path d="M2.5 15.5h10.5v3.5H2.5z" />
      <path d="M13 17h6.5l1.5-2v4h-8" />
      <circle cx="5.5" cy="19.6" r="1.4" />
      <circle cx="17.5" cy="19.6" r="1.4" />
      <path d="M5 15.5 19.5 4.5" />
      <path d="M8.5 15.5 11 11" />
      <path d="M19.5 4.5v6" />
      <path d="M19.5 10.5v1.4a1.4 1.4 0 1 1-1.4 1.4" />
    </>
  ),

  clipboard: (
    <>
      <path d="M8.5 4.5H5.5v16.5h13V4.5h-3" />
      <path d="M8.5 3h7v3h-7z" />
      <path d="m9 13.5 2.2 2.2 4.3-4.4" />
    </>
  ),
  document: (
    <>
      <path d="M6 3h8.5L18 6.5V21H6z" />
      <path d="M14.5 3v3.5H18" />
      <path d="M9 11.5h6M9 15h6M9 18.5h3.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 7v5.2l3.2 2" />
    </>
  ),
  logs: (
    <>
      <circle cx="7.8" cy="15.6" r="3.6" />
      <circle cx="16.2" cy="15.6" r="3.6" />
      <circle cx="12" cy="8.4" r="3.6" />
      <circle cx="7.8" cy="15.6" r="1" />
      <circle cx="16.2" cy="15.6" r="1" />
      <circle cx="12" cy="8.4" r="1" />
    </>
  ),
  broom: (
    <>
      <path d="m15.5 2.5-4 9.5" />
      <path d="M7.5 12h8.5l1.5 9H5.5z" />
      <path d="M9 16.5 8.5 21M12 16.5V21M15 16.5l.5 4.5" />
    </>
  ),
  ruler: (
    <>
      <path d="M3 16.5 16.5 3l4.5 4.5L7.5 21z" />
      <path d="m7.2 12.3 2 2M10.2 9.3l2 2M13.2 6.3l2 2" />
    </>
  ),
  leaf: (
    <>
      <path d="M4.5 19.5C4.5 11 10.5 4.5 20 4.5c0 9.5-6.5 15.5-15.5 15" />
      <path d="M4.5 19.5 13 11" />
    </>
  ),
  calendar: (
    <>
      <path d="M4 5.5h16V20H4z" />
      <path d="M4 10h16M8.5 3v4.5M15.5 3v4.5" />
      <path d="m9.5 15 1.8 1.8 3.4-3.4" />
    </>
  ),
  chat: (
    <>
      <path d="M4 4.5h16v11H9.5L4 20z" />
      <path d="M8 8.5h8M8 11.8h5" />
    </>
  ),
  nest: (
    <>
      <path d="M3 13.5h18c-1 4-4.5 6-9 6s-8-2-9-6z" />
      <path d="M5.5 16.5c2 .8 4 1 6.5 1s4.5-.2 6.5-1" />
      <ellipse cx="9.6" cy="10.4" rx="2" ry="2.6" />
      <ellipse cx="14.4" cy="10.4" rx="2" ry="2.6" />
    </>
  ),
  cone: (
    <>
      <path d="M10.2 3.5h3.6L18 19H6z" />
      <path d="M8.6 9.5h6.8M7.3 14.3h9.4" />
      <path d="M3.5 19h17" />
    </>
  ),
  blade: (
    <>
      {/* Circular saw blade with slanted teeth (redrawn 8 Nov 2026: the spokes read as a sun) */}
      <path d="M19.60 12.00L21.04 14.58L18.85 15.30L18.85 15.30L19.02 18.25L16.74 17.94L16.74 17.94L15.62 20.68L13.69 19.41L13.69 19.41L11.49 21.39L10.31 19.41L10.31 19.41L7.47 20.24L7.26 17.94L7.26 17.94L4.35 17.46L5.15 15.30L5.15 15.30L2.74 13.60L4.40 12.00L4.40 12.00L2.96 9.42L5.15 8.70L5.15 8.70L4.98 5.75L7.26 6.06L7.26 6.06L8.38 3.32L10.31 4.59L10.31 4.59L12.51 2.61L13.69 4.59L13.69 4.59L16.53 3.76L16.74 6.06L16.74 6.06L19.65 6.54L18.85 8.70L18.85 8.70L21.26 10.40L19.60 12.00Z" />
      <circle cx="12" cy="12" r="2.2" />
    </>
  ),

  tree: (
    <>
      <path d="M12 21v-6.5" />
      <path d="M12 3c3.4 0 6 2.6 6 5.8 0 3.4-2.7 6.2-6 6.2s-6-2.8-6-6.2C6 5.6 8.6 3 12 3z" />
      <path d="m12 13.5-2.4-2.4M12 11.5l2.4-2.4" />
      <path d="M8.5 21h7" />
    </>
  ),
  layers: (
    <>
      <path d="M12 4 21 8.5 12 13 3 8.5z" />
      <path d="m3 12.5 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </>
  ),
  helmet: (
    <>
      {/* Safety helmet: dome, a raised ridge over the crown, and a brim (redrawn 8 Nov 2026:
          the first version read as a food cloche) */}
      <path d="M5 16V13.5a7 7 0 0 1 14 0V16" />
      <path d="M10.2 16V7.2M13.8 16V7.2M10.2 7.2a8 8 0 0 1 3.6 0" />
      <path d="M3 16h18.5a1 1 0 0 1 1 1v.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V17a1 1 0 0 1 1-1z" />
    </>
  ),
  arrows: (
    <>
      <path d="M3.5 12h17" />
      <path d="M7.5 8 3.5 12l4 4" />
      <path d="m16.5 8 4 4-4 4" />
    </>
  ),
  shears: (
    <>
      <circle cx="6" cy="6" r="2.6" />
      <circle cx="6" cy="18" r="2.6" />
      <path d="M8.1 7.6 20.5 18M8.1 16.4 20.5 6" />
    </>
  ),
  wind: (
    <>
      <path d="M3 8.5h10.5a3 3 0 1 0-3-3" />
      <path d="M3 12.5h15a3 3 0 1 1-3 3" />
      <path d="M3 16.5h7" />
    </>
  ),
  building: (
    <>
      {/* Civic building: pediment and columns (redrawn 8 Nov 2026: the house read as a face) */}
      <path d="M3 9.5 12 4l9 5.5z" />
      <path d="M5.5 9.5v8.5M10 9.5v8.5M14 9.5v8.5M18.5 9.5v8.5" />
      <path d="M3.5 18h17M2.5 20.5h19" />
    </>
  ),

  stump: (
    <>
      {/* Stump with flared roots (redrawn 8 Nov 2026: the straight sides read as a roll) */}
      <ellipse cx="12" cy="9" rx="6.5" ry="2.4" />
      <path d="M9.6 9c0-.6 1-1 2.4-1s2.4.4 2.4 1" />
      <path d="M5.5 9v5.5c0 1.6-1.2 3.3-3 4.5" />
      <path d="M18.5 9v5.5c0 1.6 1.2 3.3 3 4.5" />
      <path d="M9.5 16.2c-.3 1.5-.9 2.8-2 3.8M14.5 16.2c.3 1.5.9 2.8 2 3.8" />
      <path d="M5.5 14.5c2 1.3 4.2 1.8 6.5 1.8s4.5-.5 6.5-1.8" />
    </>
  ),

  alert: (
    <>
      <path d="M12 3.5 21.5 20h-19z" />
      <path d="M12 10v4.5M12 17.4v.1" />
    </>
  ),
} satisfies Record<string, ReactNode>;

/** The icon names a data entry can use for `icon` */
export type WorkIconName = keyof typeof paths;

export function WorkIcon({ name, className = "h-7 w-7" }: { name: WorkIconName; className?: string }) {
  const icon = paths[name];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {icon}
    </svg>
  );
}
