"use client";

import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { SignIn, signOut, useUser } from "@/components/sign-in";

const rooms = [
  ["/admin/", "Admin"],
  ["/admin/mess/", "The Mess"],
  ["/admin/bingo/", "Bingo"],
];

/** The one door to everything private. Nothing behind it is drawn, or fetched, until you're signed in. */
export function Admin({ children }: { children: ReactNode }) {
  const user = useUser();
  const path = usePathname();
  const [leaving, setLeaving] = useState(false);

  if (!user) {
    return (
      <main className="admin admin-door">
        {user === undefined ? <p role="status">Opening…</p> : <SignIn />}
      </main>
    );
  }
  return (
    <>
      <nav className="admin-bar" aria-label="Admin">
        {rooms.map(([href, name]) => <a key={href} href={href} aria-current={href === path ? "page" : undefined}>{name}</a>)}
        <button type="button" disabled={leaving} onClick={() => { setLeaving(true); void signOut().finally(() => setLeaving(false)); }}>Sign out</button>
      </nav>
      <div key={user}>{children}</div>
    </>
  );
}
