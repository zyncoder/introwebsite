"use client";

import { useEffect, useState } from "react";
import type { Plan } from "@/content/mess";
import { count, done, lines, loadSquares, pace, say, sundays, thisWeek, type Draw, type Square } from "@/lib/bingo";
import { supabase } from "@/lib/supabase";

type Loaded<T> = T | "loading" | "failed" | "refused";
type Kitchen = { plan: Plan; bought: string[] };
type Card = { squares: Square[]; draws: Draw[] };

async function loadKitchen(): Promise<Loaded<Kitchen>> {
  const [plan, ticks] = await Promise.all([
    supabase.from("mess_plan").select("data").eq("id", "week").maybeSingle(),
    supabase.from("mess_ticks").select("value").eq("list", "mess-shopping").maybeSingle(),
  ]);
  if (plan.error || ticks.error) return "failed";
  return plan.data ? { plan: plan.data.data as Plan, bought: (ticks.data?.value as string[]) ?? [] } : "refused";
}

async function loadCard(): Promise<Loaded<Card>> {
  const [squares, draws] = await Promise.all([loadSquares(), supabase.from("bingo_draws").select("week, square")]);
  if (squares.error || draws.error) return "failed";
  return squares.data.length === 25 ? { squares: squares.data, draws: draws.data } : "refused";
}

/** The first thing behind the login: today, from each private page. */
export function Dashboard() {
  const [kitchen, setKitchen] = useState<Loaded<Kitchen>>("loading");
  const [card, setCard] = useState<Loaded<Card>>("loading");

  useEffect(() => {
    const look = () => {
      if (document.visibilityState !== "visible") return;
      // Something already on show is better than an error, when a later look fails
      void loadKitchen().then((next) => setKitchen((old) => (next === "failed" && typeof old === "object" ? old : next)));
      void loadCard().then((next) => setCard((old) => (next === "failed" && typeof old === "object" ? old : next)));
    };
    look();
    document.addEventListener("visibilitychange", look);
    return () => document.removeEventListener("visibilitychange", look);
  }, []);

  return (
    <main className="admin">
      <header>
        <h1>Admin</h1>
        <p>{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</p>
      </header>
      <div className="admin-rooms">
        <section className="admin-room admin-mess" aria-labelledby="admin-mess">
          <h2 id="admin-mess"><a href="/admin/mess/">The Mess</a></h2>
          {typeof kitchen === "object" ? <Today {...kitchen} /> : <Waiting state={kitchen} />}
        </section>
        <section className="admin-room admin-bingo" aria-labelledby="admin-bingo">
          <h2 id="admin-bingo"><a href="/admin/bingo/">2027 goals bingo</a></h2>
          {typeof card === "object" ? <Goals {...card} /> : <Waiting state={card} />}
        </section>
      </div>
    </main>
  );
}

function Waiting({ state }: { state: "loading" | "failed" | "refused" }) {
  return <p role="status">{state === "loading" ? "Opening…" : state === "refused" ? "This account can't open this one." : "This didn't load. Check your connection and reload the page."}</p>;
}

function Today({ plan, bought }: Kitchen) {
  const now = new Date();
  const index = (now.getDay() + 6) % 7;
  const day = plan.week[index], next = plan.week[(index + 1) % 7];
  const items = plan.trips.flatMap((t) => t.items);
  const got = items.filter((x) => bought.includes(x.id)).length;

  return (
    <>
      <a className="admin-leaf" href="/admin/mess/" data-sunday={index === 6 || undefined}>
        <span>{day.day}{day.veg && ", veg day"}</span>
        <b>{now.getDate()}</b>
        <strong>{day.pot.name}</strong>
        <em>with {day.sabzi.name.toLowerCase()}, {day.time}</em>
      </a>
      <dl>
        <div><dt>Tonight, for tomorrow</dt><dd>{next.ahead}</dd></div>
        <div><dt>Tomorrow</dt><dd>{next.pot.name}</dd></div>
        <div><dt>Groceries</dt><dd><a href="/admin/mess/#grocery">{got} of {items.length} bought</a></dd></div>
      </dl>
    </>
  );
}

function Goals({ squares, draws }: Card) {
  const bingos = lines.filter((l) => l.every((i) => done(squares[i]))).length;
  const week = thisWeek();
  const drawn = draws.find((d) => d.week === week);
  const behind = squares.filter((s) => s.target > 1 && pace(s).behind > 0)
    .sort((a, b) => pace(b).behind / b.target - pace(a).behind / a.target).slice(0, 3);
  const last = squares.flatMap((s) => s.log.map((e) => ({ ...e, s })))
    .sort((a, b) => b.day.localeCompare(a.day) || b.created_at.localeCompare(a.created_at))[0];

  return (
    <>
      <a className="admin-card" href="/admin/bingo/">
        <span className="admin-squares" aria-hidden="true">{squares.map((s) => <i key={s.square} data-done={done(s) || undefined} data-begun={count(s) > 0 || undefined} />)}</span>
        <span><b>{squares.filter(done).length}</b> of 25 squares done</span>
        <span><b>{bingos}</b> {bingos === 1 ? "bingo" : "bingos"}</span>
      </a>
      <dl>
        <div>
          <dt>Sunday draw</dt>
          <dd>{drawn ? <><a href={`/admin/bingo/#${drawn.square}`}>{squares[drawn.square].label}</a>. {squares[drawn.square].prompt}</>
            : week ? <a href="/admin/bingo/#draw">Draw this week&rsquo;s square</a> : `The first is on ${say(sundays[0], { weekday: "long", day: "numeric", month: "long" })}`}</dd>
        </div>
        <div>
          <dt>Furthest behind</dt>
          <dd>{behind.length ? <ul>{behind.map((s) => <li key={s.square}><a href={`/admin/bingo/#${s.square}`}>{s.label}</a> <span>{pace(s).status}</span></li>)}</ul> : "Nothing. You're on pace."}</dd>
        </div>
        <div><dt>Last logged</dt><dd>{last ? <><a href={`/admin/bingo/#${last.s.square}`}>{last.s.label}</a>, {say(last.day)}</> : "Nothing yet"}</dd></div>
      </dl>
    </>
  );
}
