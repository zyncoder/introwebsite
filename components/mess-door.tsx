"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Mess } from "@/components/mess";
import { SignIn, signOut, useUser } from "@/components/sign-in";
import type { Plan } from "@/content/mess";
import { supabase } from "@/lib/supabase";

const UNSENT = "mess-unsent";

const readUnsent = (): Record<string, unknown> => {
  try { return JSON.parse(localStorage.getItem(UNSENT) ?? "{}"); } catch { return {}; }
};

/** The Mess is private: once you're signed in, this fetches the recipes and keeps the ticks in step. */
export function MessDoor() {
  const user = useUser();
  if (user === undefined) return <p className="mess-wait" role="status">Opening…</p>;
  return user ? <Kitchen key={user} /> : <SignIn className="mess-leaf mess-door" />;
}

function Kitchen() {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [saved, setSaved] = useState<Record<string, unknown>>({});
  const [state, setState] = useState<"loading" | "open" | "refused" | "failed">("loading");
  const [behind, setBehind] = useState(false);
  const unsent = useRef<Record<string, unknown> | null>(null);
  const sending = useRef(false);

  // Ticks wait on the device until the account has them, so a dead spot in the kitchen loses nothing
  const send = useCallback(async () => {
    const waiting = (unsent.current ??= readUnsent());
    if (sending.current) return;
    sending.current = true;
    for (let next; (next = Object.entries(waiting)[0]); ) {
      const [list, value] = next;
      const { error } = await supabase.from("mess_ticks").upsert({ list, value, updated_at: new Date().toISOString() });
      setBehind(!!error);
      if (error) break;
      if (waiting[list] === value) delete waiting[list];
      try { localStorage.setItem(UNSENT, JSON.stringify(waiting)); } catch {}
    }
    sending.current = false;
  }, []);

  const onSave = useCallback((list: string, value: unknown) => {
    const waiting = (unsent.current ??= readUnsent());
    waiting[list] = value;
    try { localStorage.setItem(UNSENT, JSON.stringify(waiting)); } catch {}
    void send();
  }, [send]);

  const fetchTicks = useCallback(async () => {
    await send();
    const { data, error } = await supabase.from("mess_ticks").select("list, value");
    if (error) return false;
    // Anything ticked while this was on its way is newer than the answer
    setSaved({ ...Object.fromEntries(data.map(({ list, value }) => [list, value])), ...unsent.current });
    return true;
  }, [send]);

  const open = useCallback(async () => {
    setState("loading");
    const [{ data, error }, ticks] = await Promise.all([
      supabase.from("mess_plan").select("data").eq("id", "week").maybeSingle(),
      fetchTicks(),
    ]);
    if (error || !ticks) return setState("failed");
    if (!data) return setState("refused");
    setPlan(data.data as Plan);
    setState("open");
  }, [fetchTicks]);

  useEffect(() => { void open(); }, [open]);

  // Coming back to the page picks up what was ticked on another device
  useEffect(() => {
    if (state !== "open") return;
    const again = () => { if (document.visibilityState === "visible") void fetchTicks(); };
    document.addEventListener("visibilitychange", again);
    addEventListener("online", again);
    return () => {
      document.removeEventListener("visibilitychange", again);
      removeEventListener("online", again);
    };
  }, [state, fetchTicks]);

  async function leave() {
    await send();
    await signOut();
  }

  if (state === "loading") return <p className="mess-wait" role="status">Opening…</p>;
  if (state !== "open" || !plan) {
    return (
      <section className="mess-leaf mess-door" role="alert">
        <h2>{state === "refused" ? "Not on the list" : "Couldn't open"}</h2>
        <p>{state === "refused" ? "You're signed in, but this account can't open The Mess." : "The recipes didn't load. Check your connection and try again."}</p>
        {state === "failed" && <button type="button" onClick={open}>Try again</button>}
        <button type="button" onClick={leave}>Sign out</button>
      </section>
    );
  }
  return (
    <>
      <Mess plan={plan} saved={saved} onSave={onSave} />
      <div className="mess-out">
        <p role="status">{behind && "Ticks are saved on this device, and will sync when you're back online."}</p>
        <a href="/bingo/">2027 goals bingo</a>
        <button type="button" onClick={leave}>Sign out</button>
      </div>
    </>
  );
}
