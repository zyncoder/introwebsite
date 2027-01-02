"use client";

import { Fragment, useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { SundayDraw } from "@/components/bingo-draw";
import { Progress } from "@/components/bingo-progress";
import { beforeLeaving } from "@/components/sign-in";
import { count, done, doneOn, firstDay, inOrder, lines, loadSquares, pace, say, sticker, thisWeek, today, type Draw, type Entry, type Square } from "@/lib/bingo";
import { supabase } from "@/lib/supabase";

/** The goals are in Supabase and never in this public repo. */
export function Bingo() {
  return (
    <main className="bingo">
      <div className="bingo-page">
        <h1>2027 goals bingo</h1>
        <Board />
      </div>
    </main>
  );
}

type Change = (squares: Square[]) => Square[];
const on = (square: number, change: (s: Square) => Square): Change => (all) => all.map((s) => (s.square === square ? change(s) : s));

/** One for each, filled as you go, as on the printed card. */
function Circles({ so, target }: { so: number; target: number }) {
  if (target > 100) return <i className="bingo-bar" style={{ "--so": so / target, "--due": 0 } as CSSProperties} />;
  const size = target > 30 ? "small" : target > 12 ? "medium" : undefined;
  return <span className="bingo-circles" data-size={size}>{Array.from({ length: target }, (_, k) => <i key={k} data-on={k < Math.floor(so) || undefined} />)}</span>;
}

function Board() {
  const [squares, setSquares] = useState<Square[]>([]);
  const [prizes, setPrizes] = useState<string[]>([]);
  const [draws, setDraws] = useState<Draw[]>([]);
  const [drawing, setDrawing] = useState(false);
  const [state, setState] = useState<"loading" | "open" | "refused" | "failed">("loading");
  const [chosen, setChosen] = useState(2);
  const [editing, setEditing] = useState(false);
  const [fresh, setFresh] = useState(-1);
  const [note, setNote] = useState("");
  const panel = useRef<HTMLDialogElement>(null);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const drafts = useRef<Record<number, string>>({}); // notes that never arrived
  const edit = useRef<HTMLButtonElement>(null);
  const kept = useRef<Square[]>([]); // what the account is known to hold
  const now = useRef<Square[]>([]); // what the board shows, ahead of any redraw
  const pending = useRef(0);
  const lost = useRef(false);
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const show = (next: Square[]) => { now.current = next; setSquares(next); };

  const load = useCallback(async () => {
    const [{ data, error }, won, drawn] = await Promise.all([
      loadSquares(),
      supabase.from("bingo_prizes").select("prize").order("line"),
      supabase.from("bingo_draws").select("week, square"),
    ]);
    if (error || won.error || drawn.error) return "failed" as const;
    if (data.length !== 25) return "refused" as const;
    // A mark made while this was on its way is newer than the answer
    if (!pending.current) { kept.current = data; show(data); }
    setPrizes(won.data.map((p) => p.prize));
    setDraws(drawn.data);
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

  useEffect(() => {
    const finish = () => queue.current;
    beforeLeaving.add(finish);
    return () => { beforeLeaving.delete(finish); };
  }, []);

  // Links from the dashboard: a square by its number, or the draw
  useEffect(() => {
    if (state !== "open" || !location.hash) return;
    const to = location.hash.slice(1);
    if (to === "draw") document.getElementById("bingo-draw")?.scrollIntoView({ block: "center" });
    else if (/^\d+$/.test(to) && Number(to) < 25) { setChosen(Number(to)); panel.current?.showModal(); }
    history.replaceState(null, "", location.pathname);
  }, [state]);

  /** Shows a change at once, sends it in turn, and puts it back if it never arrives. */
  function save(change: Change, send: () => PromiseLike<{ data: unknown[] | null; error: unknown }>) {
    show(change(now.current));
    setNote("Saving…");
    pending.current++;
    const sent = queue.current.then(async () => {
      const { data, error } = await send();
      const saved = !error && data?.length === 1;
      if (saved) kept.current = change(kept.current);
      else lost.current = true;
      if (!--pending.current) {
        if (lost.current) show(kept.current);
        setNote(lost.current ? "That didn't save, so it's been put back. Check your connection and try again." : "Saved");
        lost.current = false;
      }
      return saved;
    });
    queue.current = sent;
    return sent;
  }

  function choose(square: number) {
    setChosen(square);
    setEditing(false);
    setNote("");
    panel.current?.showModal();
  }

  function stopEditing() {
    setEditing(false);
    requestAnimationFrame(() => edit.current?.focus());
  }

  function submitSquare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const row = {
      label: String(form.get("label")).trim() || s.label,
      goal: String(form.get("goal")).trim(),
      target: Number(form.get("target")),
      unit: String(form.get("unit")).trim(),
      prompt: String(form.get("prompt")).trim(),
      proof: String(form.get("proof")).trim(),
    };
    void save(on(chosen, (q) => ({ ...q, ...row })), () =>
      supabase.from("bingo_squares").update({ ...row, updated_at: new Date().toISOString() }).eq("square", chosen).select("square"));
    stopEditing();
  }

  async function submitEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const field = event.currentTarget.elements.namedItem("note") as HTMLInputElement;
    const typed = field.value;
    const row = { id: crypto.randomUUID(), day: String(form.get("day")), amount: Number(form.get("amount") ?? 1), note: typed.trim() };
    const entry: Entry = { ...row, created_at: new Date().toISOString() };
    const before = now.current[chosen], after = { ...before, log: [...before.log, entry] };
    field.value = "";
    delete drafts.current[chosen];
    // The last one: back to the card, to see the sticker land
    if (!done(before) && done(after)) {
      setFresh(chosen);
      panel.current?.close();
      cells.current[chosen]?.scrollIntoView({ block: "nearest" });
    }
    const saved = await save(on(chosen, (q) => ({ ...q, log: [...q.log, entry] })), () =>
      supabase.from("bingo_log").insert({ ...row, square: chosen }).select("id"));
    if (saved) return;
    drafts.current[chosen] = typed;
    if (!field.value) field.value = typed;
  }

  const remove = (id: string) =>
    save(on(chosen, (q) => ({ ...q, log: q.log.filter((e) => e.id !== id) })), () => supabase.from("bingo_log").delete().eq("id", id).select("id"));

  async function draw() {
    const week = thisWeek();
    const last = draws.reduce((a, d) => (d.week > a.week ? d : a), { week: "", square: -1 }).square;
    const open = now.current.filter((q) => !done(q));
    const hat = open.filter((q) => q.square !== last || open.length === 1);
    if (!week || !hat.length) return;
    setDrawing(true);
    const square = hat[Math.floor(Math.random() * hat.length)].square;
    const { error } = await supabase.from("bingo_draws").insert({ week, square });
    if (!error) setDraws((all) => [...all, { week, square }]);
    else await load(); // perhaps already drawn on another device
    setNote(error && error.code !== "23505" ? "The draw didn't save. Check your connection and try again." : "");
    setDrawing(false);
  }

  if (state === "loading") return <p className="bingo-wait" role="status">Opening…</p>;
  if (state !== "open") {
    return (
      <section className="bingo-panel bingo-door" role="alert">
        <h2>{state === "refused" ? "Not on the list" : "Couldn't open"}</h2>
        <p>{state === "refused" ? "You're signed in, but this account has no bingo card." : "Your card didn't load. Check your connection and try again."}</p>
        {state === "failed" && <button type="button" onClick={open}>Try again</button>}
      </section>
    );
  }

  const s = squares[chosen];
  const won = lines.filter((l) => l.every((i) => done(squares[i])));
  const dabbed = squares.filter(done).length;
  const left = Math.min(...lines.filter((l) => !won.includes(l)).map((l) => l.filter((i) => !done(squares[i])).length));
  const tally = dabbed === 25 ? "Full house!"
    : `${dabbed} of 25 dabbed, ${won.length ? `${won.length} bingo${won.length > 1 ? "s" : ""}` : `${left} to go for a bingo`}`;
  const finished = doneOn(s);
  const many = s.target > 1;
  const { status, need } = pace(s);

  const prize = (line: number) => (
    <div key={`prize-${line}`} className="bingo-prize" data-won={won.includes(lines[line]) || undefined}>{prizes[line]}{won.includes(lines[line]) && <strong>Won</strong>}</div>
  );

  return (
    <>
      <p className="bingo-tally"><span aria-live="polite">{tally}</span> <span role="status">{note}</span></p>
      <div className="bingo-card">
        <div className="bingo-head" aria-hidden="true">{[..."BINGO"].map((c) => <span key={c}>{c}</span>)}<span>Row prizes</span></div>
        <div className="bingo-grid">
          {squares.map((q, i) => {
            const so = count(q), when = doneOn(q);
            return (
              <Fragment key={i}>
                <button
                  type="button"
                  ref={(el) => { cells.current[i] = el; }}
                  className={`${when ? "is-done" : ""}${i === fresh ? " is-new" : ""}`}
                  aria-haspopup="dialog"
                  aria-label={`${q.label}, ${when ? `done on ${say(when)}` : q.target > 1 ? `${so} of ${q.target}` : "not done"}`}
                  onClick={() => choose(i)}
                >
                  <b>{q.label}</b>
                  <span>{q.goal}</span>
                  {q.prompt && <span className="bingo-prompt">If drawn: {q.prompt}</span>}
                  {q.combo && <span className="bingo-combo">Combo night</span>}
                  {when ? <small>{say(when)}</small> : q.target > 1 && <small>{so}/{q.target}</small>}
                  {q.target > 1 && !when && <Circles so={so} target={q.target} />}
                  {when && <em style={{ "--r": `${((i * 47) % 29) - 14}deg` } as CSSProperties}>{sticker(i)}</em>}
                  {q.proof && <span className="bingo-proof">Proof: {q.proof}</span>}
                </button>
                {i % 5 === 4 && prize((i - 4) / 5)}
              </Fragment>
            );
          })}
          {[5, 6, 7, 8, 9].map(prize)}
          <div className="bingo-prize is-corner">Column prizes</div>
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

      <SundayDraw squares={squares} draws={draws} busy={drawing} onDraw={() => void draw()} onPick={choose} />

      <dialog ref={panel} className="bingo-panel" aria-labelledby="bingo-square" onClose={() => setEditing(false)} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <div>
          <button type="button" className="bingo-close" aria-label="Close" onClick={() => panel.current?.close()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button>
          <h2 id="bingo-square">{s.label}</h2>
          {editing ? (
            <form key={chosen} onSubmit={submitSquare}>
              <label>On the square<input name="label" maxLength={28} required autoFocus defaultValue={s.label} /></label>
              <label>The full goal<textarea name="goal" rows={3} maxLength={240} defaultValue={s.goal} /></label>
              <div className="bingo-two">
                <label>Target count<input name="target" type="number" min={1} max={9999} step={1} required defaultValue={s.target} /></label>
                <label>Counted in<input name="unit" maxLength={40} placeholder="books, classes…" defaultValue={s.unit} /></label>
              </div>
              <label>If drawn<input name="prompt" maxLength={160} defaultValue={s.prompt} /></label>
              <label>Proof<input name="proof" maxLength={80} defaultValue={s.proof} /></label>
              <div className="bingo-row">
                <button className="is-main">Save square</button>
                <button type="button" onClick={stopEditing}>Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <p>{s.goal}</p>
              {many && (
                <div className="bingo-standing">
                  <div className="bingo-count">{count(s)} <span>of {s.target} {s.unit}</span></div>
                  <i className="bingo-bar" style={{ "--so": Math.min(1, count(s) / s.target), "--due": 0 } as CSSProperties} />
                  {!finished && <p><b>{status}.</b> {need}.</p>}
                </div>
              )}
              {finished && <p><b>Done on {say(finished, { day: "numeric", month: "long", year: "numeric" })}.</b></p>}
              {s.prompt && !finished && <p className="bingo-prompt">If drawn: {s.prompt}</p>}
              {s.proof && <p>Proof: {s.proof}</p>}
              {(many || !finished) && (
                <form key={chosen} className="bingo-entry" onSubmit={submitEntry}>
                  <div className="bingo-two">
                    <label>Date<input name="day" type="date" required min={firstDay} max={today()} defaultValue={today()} /></label>
                    {many && <label>How many<input name="amount" type="number" inputMode="decimal" min={0.01} max={9999} step="any" required defaultValue={1} /></label>}
                  </div>
                  <label>Note, if you like<input name="note" maxLength={200} autoComplete="off" defaultValue={drafts.current[chosen]} /></label>
                  <div className="bingo-row"><button className="is-main">{many ? "Log it" : "Dab it, done"}</button></div>
                </form>
              )}
              {s.log.length > 0 && (
                <ul className="bingo-entries" aria-label="What you've logged">
                  {inOrder(s.log).reverse().map((e) => (
                    <li key={e.id}>
                      <time dateTime={e.day}>{say(e.day)}</time>
                      <span>{many && <b>+{e.amount} </b>}{e.note}</span>
                      <button type="button" aria-label={`Remove the entry for ${say(e.day)}`} onClick={() => void remove(e.id)}>Remove</button>
                    </li>
                  ))}
                </ul>
              )}
              <div className="bingo-row"><button type="button" ref={edit} onClick={() => setEditing(true)}>Edit square</button></div>
            </>
          )}
          <p className="bingo-note">{note}</p>
        </div>
      </dialog>

      <section className="bingo-panel bingo-prizes" aria-labelledby="bingo-prizes">
        <h2 id="bingo-prizes">Prizes</h2>
        <ul>
          {prizes.map((what, i) => (
            <li key={i} data-won={won.includes(lines[i]) || undefined}>
              <b>{i < 5 ? `Row ${i + 1}` : `Column ${"BINGO"[i - 5]}`}</b><span>{what}</span>{won.includes(lines[i]) && <strong>Won</strong>}
            </li>
          ))}
        </ul>
      </section>

      <Progress squares={squares} bingos={won.length} onPick={choose} />
    </>
  );
}
