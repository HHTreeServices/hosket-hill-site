import type { ReactNode } from "react";

// Button label for the slanted sweep hover (see .btn and .btn-label in
// globals.css). The label is rendered twice in one grid cell: on hover the first copy
// swings up and out on an arc while the second swings in from below, as a slanted fill
// sweeps across the pill. The second copy is hidden from screen readers.
export function BtnLabel({ children }: { children: ReactNode }) {
  return (
    <span className="btn-label">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}
