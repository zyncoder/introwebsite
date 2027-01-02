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

/** Work to finish before the account goes, such as marks still on their way to it. */
export const beforeLeaving = new Set<() => Promise<unknown>>();

/** Signs out on this device and takes the private pages' copies with it, except ticks that never reached the account. */
export async function signOut() {
  await Promise.allSettled([...beforeLeaving].map((finish) => finish()));
  try {
    const unsent = (localStorage.getItem("mess-unsent") ?? "{}") !== "{}";
    for (const key of Object.keys(localStorage)) if (key.startsWith("mess-") && !(unsent && key === "mess-unsent")) localStorage.removeItem(key);
  } catch {}
  await supabase.auth.signOut({ scope: "local" });
}

export function SignIn() {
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
    <form onSubmit={submit}>
      <h1>Sign in</h1>
      <p>This page is private.</p>
      <label htmlFor="door-email">Email</label>
      <input id="door-email" name="email" type="email" autoComplete="username" required aria-describedby="door-problem" />
      <label htmlFor="door-password">Password</label>
      <input id="door-password" name="password" type="password" autoComplete="current-password" required aria-describedby="door-problem" />
      <button disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      <p className="door-error" id="door-problem" role="alert">{problem}</p>
    </form>
  );
}
