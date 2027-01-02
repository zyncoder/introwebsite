"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { SignIn, signOut, useUser } from "@/components/sign-in";
import { supabase } from "@/lib/supabase";

type Square = { square: number; label: string; goal: string; target: number; unit: string; count: number; done_on: string | null };

const done = (s: Square) => s.count >= s.target;
const five = [0, 1, 2, 3, 4];
const lines = [
  ...five.map((a) => five.map((b) => a * 5 + b)),
  ...five.map((a) => five.map((b) => b * 5 + a)),
  [0, 6, 12, 18, 24],
  [4, 8, 12, 16, 20],
];

/** Private, like The Mess. The goals are in Supabase and never in this public repo. */
export function Bingo() {
  const user = useUser();
  if (user === undefined) return <p className="bingo-wait" role="status">Opening…</p>;
  return user ? <Board key={user} /> : <SignIn className="bingo-panel bingo-door" />;
}

function Board() {
  const [squares, setSquares] = useState<Square[]>([]);
  const [state, setState] = useState<"loading" | "open" | "refused" | "failed">("loading");
  const [chosen, setChosen] = useState(2);
  const [editing, setEditing] = useState(false);
  const [fresh, setFresh] = useState(-1);
  const [note, setNote] = useState("");
  const panel = useRef<HTMLElement>(null);
  const edit = useRef<HTMLButtonElement>(null);
  const kept = useRef<Square[]>([]); // what the account is known to hold
  const now = useRef<Square[]>([]); // what the board shows, ahead of any redraw
  const pending = useRef(0);
  const line = useRef(Promise.resolve());

  const show = (next: Square[]) => { now.current = next; setSquares(next); };

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("bingo_squares").select("square, label, goal, target, unit, count, done_on").order("square");
    if (error) return "failed" as const;
    if (data.length !== 25) return "refused" as const;
    // A mark made while this was on its way is newer than the answer
    if (!pending.current) { kept.current = data; show(data); }
    return "open" as const;
  }, []);

  const open = useCallback(async () => {
    setState("loading");
    setState(await load());
  }, [load]);

  useEffect(() => { void open(); }, [open]);

  // Coming back to the page picks up what was marked on another device
  useEffect(() => {
    if (state !== "open") return;
    const again = () => { if (document.visibilityState === "visible") void load(); };
    document.addEventListener("visibilitychange", again);
    return () => document.removeEventListener("visibilitychange", again);
  }, [state, load]);

  function save(patch: Partial<Square>) {
    const before = now.current[chosen];
    const next = { ...before, ...patch };
    if (!done(next)) next.done_on = null;
    else if (!done(before)) {
      next.done_on = new Date().toLocaleDateString("en-CA");
      setFresh(chosen);
    }
    show(now.current.map((s) => (s.square === next.square ? next : s)));
    setNote("Saving…");
    pending.current++;
    line.current = line.current.then(async () => {
      const { square, ...rest } = next;
      const { data, error } = await supabase.from("bingo_squares").update({ ...rest, updated_at: new Date().toISOString() }).eq("square", square).select("square");
      const saved = !error && data.length === 1;
      if (saved) kept.current = kept.current.map((s) => (s.square === square ? next : s));
      if (--pending.current) return;
      const lost = now.current.some((s, i) => s !== kept.current[i]);
      if (lost) show(kept.current);
      setNote(lost ? "That didn't save, so it's been put back. Check your connection and try again." : "Saved");
    });
  }

  function choose(square: number) {
    setChosen(square);
    setEditing(false);
    panel.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  function stopEditing() {
    setEditing(false);
    requestAnimationFrame(() => edit.current?.focus());
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const target = Number(form.get("target"));
    save({
      label: String(form.get("label")).trim() || s.label,
      goal: String(form.get("goal")).trim(),
      target,
      count: Math.min(target, Number(form.get("count"))),
      unit: target > 1 ? s.unit : "",
    });
    stopEditing();
  }

  async function leave() {
    await line.current;
    await signOut();
  }

  if (state === "loading") return <p className="bingo-wait" role="status">Opening…</p>;
  if (state !== "open") {
    return (
      <section className="bingo-panel bingo-door" role="alert">
        <h2>{state === "refused" ? "Not on the list" : "Couldn't open"}</h2>
        <p>{state === "refused" ? "You're signed in, but this account has no bingo card." : "Your card didn't load. Check your connection and try again."}</p>
        {state === "failed" && <button type="button" onClick={open}>Try again</button>}
        <button type="button" onClick={leave}>Sign out</button>
      </section>
    );
  }

  const s = squares[chosen];
  const won = lines.filter((l) => l.every((i) => done(squares[i])));
  const dabbed = squares.filter(done).length;
  const left = Math.min(...lines.filter((l) => !won.includes(l)).map((l) => l.filter((i) => !done(squares[i])).length));
  const tally = dabbed === 25 ? "Full house!"
    : `${dabbed} of 25 dabbed, ${won.length ? `${won.length} bingo${won.length > 1 ? "s" : ""}` : `${left} to go for a bingo`}`;

  return (
    <>
      <p className="bingo-tally" aria-live="polite">{tally}</p>
      <div className="bingo-play">
        <div className="bingo-card">
          <div className="bingo-five bingo-head" aria-hidden="true">{[..."BINGO"].map((c) => <span key={c}>{c}</span>)}</div>
          <div className="bingo-five bingo-grid">
            {squares.map((q, i) => (
              <button
                key={i}
                type="button"
                className={`${done(q) ? "is-done" : ""}${i === fresh ? " is-new" : ""}`}
                style={{ "--r": `${(i * 47) % 360}deg` } as CSSProperties}
                aria-pressed={i === chosen}
                aria-label={`${q.label}, ${done(q) ? "done" : q.target > 1 ? `${q.count} of ${q.target}` : "not done"}`}
                onClick={() => choose(i)}
              >
                <span>{q.label}</span>
                {q.target > 1 && <small>{q.count}/{q.target}</small>}
              </button>
            ))}
            <svg viewBox="0 0 5 5" preserveAspectRatio="none" aria-hidden="true">
              {won.map((l) => {
                const at = (k: number) => [(k % 5) + 0.5, Math.floor(k / 5) + 0.5];
                const [x, y] = at(l[0]), [u, v] = at(l[4]);
                const dx = Math.sign(u - x) * 0.38, dy = Math.sign(v - y) * 0.38;
                return <line key={l.join()} x1={x - dx} y1={y - dy} x2={u + dx} y2={v + dy} />;
              })}
            </svg>
          </div>
        </div>
        <aside className="bingo-panel" ref={panel}>
          {editing ? (
            <form key={chosen} onSubmit={submit}>
              <label>On the square<input name="label" maxLength={28} required autoFocus defaultValue={s.label} /></label>
              <label>The full goal<textarea name="goal" rows={3} maxLength={240} defaultValue={s.goal} /></label>
              <div className="bingo-two">
                <label>Target count<input name="target" type="number" min={1} max={9999} step={1} required defaultValue={s.target} /></label>
                <label>So far<input name="count" type="number" min={0} max={9999} step="any" required defaultValue={s.count} /></label>
              </div>
              <div className="bingo-row">
                <button className="is-main">Save square</button>
                <button type="button" onClick={stopEditing}>Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <h2>{s.label}</h2>
              <p>{s.goal}{done(s) && s.done_on && ` Done on ${new Date(`${s.done_on}T00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}.`}</p>
              <div className="bingo-row">
                {s.target > 1 ? (
                  <>
                    <div className="bingo-count">{s.count} <span>of {s.target} {s.unit}</span></div>
                    <button type="button" className="is-main" disabled={done(s)} onClick={() => save({ count: Math.min(s.target, now.current[chosen].count + 1) })}>Add one</button>
                    <button type="button" disabled={s.count <= 0} onClick={() => save({ count: Math.max(0, now.current[chosen].count - 1) })}>Take one off</button>
                  </>
                ) : (
                  <button type="button" className="is-main" onClick={() => save({ count: done(s) ? 0 : 1 })}>{done(s) ? "Undo this dab" : "Dab it, done"}</button>
                )}
                <button type="button" ref={edit} onClick={() => setEditing(true)}>Edit square</button>
              </div>
            </>
          )}
          <p className="bingo-note" role="status">{note}</p>
        </aside>
      </div>
      <div className="bingo-out">
        <a href="/mess/">The Mess</a>
        <button type="button" onClick={leave}>Sign out</button>
      </div>
    </>
  );
}
