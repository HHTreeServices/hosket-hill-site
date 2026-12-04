"use client";

import { useSyncExternalStore } from "react";

// Current year, rendered on the client so the static shell never depends on the clock.
export function Year() {
  const year = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => 2026,
  );
  return <>{year}</>;
}
