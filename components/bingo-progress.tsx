"use client";

import { useState, type CSSProperties } from "react";
import { count, done, firstDay, gone, pace, say, today, type Entry, type Square } from "@/lib/bingo";

const months = Array.from({ length: 12 }, (_, m) => {
  const days = new Date(Date.UTC(2027, m + 1, 0)).getUTCDate();
  return Array.from({ length: days }, (_, d) => `2027-${String(m + 1).padStart(2, "0")}-${String(d + 1).padStart(2, "0")}`);
});

/** How the year is going: totals, a year of days, each counted goal against the calendar, and the log. */
export function Progress({ squares, bingos, onPick }: { squares: Square[]; bingos: number; onPick: (square: number) => void }) {
  const [day, setDay] = useState<string | null>(null);
  const [all, setAll] = useState(false);

  const entries = squares.flatMap((s) => s.log.map((e): Entry & { s: Square } => ({ ...e, s })))
    .sort((a, b) => b.day.localeCompare(a.day) || b.created_at.localeCompare(a.created_at));
  const byDay = new Map<string, Set<string>>();
  for (const e of entries) byDay.set(e.day, (byDay.get(e.day) ?? new Set()).add(e.s.label));

  const now = today();
  const through = gone();
  const counted = squares.filter((s) => s.target > 1)
    .map((s) => ({ s, so: count(s), ...pace(s) }))
    .sort((a, b) => Number(done(a.s)) - Number(done(b.s)) || b.behind / b.s.target - a.behind / a.s.target || a.s.square - b.s.square);

  const figures = [
    [squares.filter(done).length, "of 25 squares done"],
    [bingos, bingos === 1 ? "bingo" : "bingos"],
    [byDay.size, byDay.size === 1 ? "day with progress" : "days with progress"],
    [`${Math.floor(through * 100)}%`, "of the year gone"],
  ];

  return (
    <section className="bingo-progress" aria-labelledby="bingo-progress">
      <h2 id="bingo-progress">Progress</h2>
      <dl className="bingo-figures">
        {figures.map(([n, what]) => <div key={what}><dt>{what}</dt><dd>{n}</dd></div>)}
      </dl>

      <div className="bingo-panel bingo-pace">
        <h3>Against the calendar</h3>
        <p>The pink line is where an even pace puts you today.</p>
        <ul>
          {counted.map(({ s, so, status, behind }) => (
            <li key={s.square}>
              <button type="button" onClick={() => onPick(s.square)}>
                <b>{s.label}</b>
                <span>{so} of {s.target}</span>
                <i className="bingo-bar" data-done={done(s) || undefined} style={{ "--so": Math.min(1, so / s.target), "--due": through } as CSSProperties} />
                <small data-behind={behind > 0 || undefined}>{status}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="bingo-beside">
      <div className="bingo-panel bingo-year">
        <h3>Day by day</h3>
        <p role="status">
          {day ? `${say(day)}: ${[...(byDay.get(day) ?? ["nothing logged"])].join(", ")}` : byDay.size ? "Point at or tap a day to see what you did." : "Days fill in as you log things."}
        </p>
        <div
          className="bingo-days"
          role="img"
          aria-label={`${byDay.size} days with progress between ${say(firstDay)} and ${say(now)}. Every entry is in the log.`}
          onPointerOver={(e) => setDay((e.target as HTMLElement).dataset.day ?? null)}
          onPointerDown={(e) => setDay((e.target as HTMLElement).dataset.day ?? null)}
          onPointerLeave={(e) => { if (e.pointerType === "mouse") setDay(null); }}
        >
          {months.map((days) => (
            <div key={days[0]}>
              <span>{say(days[0], { month: "short" }).slice(0, 3)}</span>
              {days.map((d) => (
                <i key={d} data-day={d} data-goals={Math.min(3, byDay.get(d)?.size ?? 0)} data-when={d === now ? "today" : d > now ? "ahead" : undefined} data-on={d === day || undefined} />
              ))}
            </div>
          ))}
        </div>
        <p className="bingo-key">Goals that day: <i data-goals="0" />0 <i data-goals="1" />1 <i data-goals="2" />2 <i data-goals="3" />3 or more</p>
      </div>

      <div className="bingo-panel bingo-log">
        <h3>Log</h3>
        {entries.length ? (
          <ul>
            {entries.slice(0, all ? undefined : 8).map((e) => (
              <li key={e.id}>
                <time dateTime={e.day}>{say(e.day)}</time>
                <span>
                  <button type="button" onClick={() => onPick(e.s.square)}>{e.s.label}</button>
                  {e.note && <small>{e.note}</small>}
                </span>
                <b>{e.s.target > 1 ? `+${e.amount}` : "Done"}</b>
              </li>
            ))}
          </ul>
        ) : <p>Nothing yet. Pick a square and log the first thing you do.</p>}
        {entries.length > 8 && <button type="button" className="bingo-more" onClick={() => setAll(!all)}>{all ? "Show the latest 8" : `Show all ${entries.length}`}</button>}
      </div>
      </div>
    </section>
  );
}
