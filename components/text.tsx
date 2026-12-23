import type { ReactNode } from "react";

/** The body of an essay. Pictures placed outside it get the wider spacing. */
export function Text({ children }: { children: ReactNode }) {
  return <div className="essay-text">{children}</div>;
}
