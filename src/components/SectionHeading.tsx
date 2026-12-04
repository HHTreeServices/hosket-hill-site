import type { ReactNode } from "react";

type Props = {
  /** Eyebrow label. Page headers (h1) only: content sections have none. */
  label?: string;
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
};

// Section header: one left-aligned column of heading, sub text, then buttons.
// Only page headers carry a small label above the heading.
export function SectionHeading({ label, title, intro, actions, dark, as: Tag = "h2", className = "" }: Props) {
  return (
    <div className={`max-w-[44rem] ${className}`}>
      {label && <p className={`dot-label mb-4 ${dark ? "text-cream/80" : "text-forest-700"}`}>{label}</p>}
      <Tag className={`h-section ${dark ? "text-cream" : "text-forest-800"}`}>{title}</Tag>
      {intro && <p className={`lede mt-5 max-w-[36rem] ${dark ? "text-cream/85" : "text-ink/80"}`}>{intro}</p>}
      {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}
