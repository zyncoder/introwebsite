"use client";

import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

/** The signed-in account: undefined until the browser has been asked, null when signed out. */
export function useUser() {
  const [user, setUser] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_, session) => setUser(session?.user.id ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  return user;
}

/** Signs out of every private page on this device, and takes their copies with it. */
export async function signOut() {
  try { for (const key of Object.keys(localStorage)) if (key.startsWith("mess-")) localStorage.removeItem(key); } catch {}
  await supabase.auth.signOut({ scope: "local" });
}

/** One login for every private page. Each page brings its own look. */
export function SignIn({ className }: { className: string }) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setProblem("");
    const { error } = await supabase.auth.signInWithPassword({ email: String(form.get("email")).trim(), password: String(form.get("password")) });
    if (!error) return;
    setBusy(false);
    if (error.code === "invalid_credentials") setProblem("That email and password don't match.");
    else if (error.status === 429) setProblem("Too many tries. Wait a few minutes, then try again.");
    else setProblem("Couldn't sign in. Check your connection and try again.");
  }

  return (
    <section className={className}>
      <form onSubmit={submit}>
        <h2>Sign in</h2>
        <p>This page is private.</p>
        <label htmlFor="door-email">Email</label>
        <input id="door-email" name="email" type="email" autoComplete="username" required aria-describedby="door-problem" />
        <label htmlFor="door-password">Password</label>
        <input id="door-password" name="password" type="password" autoComplete="current-password" required aria-describedby="door-problem" />
        <button disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        <p className="door-error" id="door-problem" role="alert">{problem}</p>
      </form>
    </section>
  );
}
