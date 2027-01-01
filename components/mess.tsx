"use client";

import { useEffect, useRef, useState } from "react";
import { amount, type Dish, type Plan, type Trip } from "@/content/mess";

type Timer = { label: string; end: number | null; left: number };

const clock = (ms: number) => {
  const s = Math.ceil(Math.max(0, ms) / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

// Storage can be missing or full, as in some private windows. The page works without it.
const load = <T,>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback; } catch { return fallback; }
};
const keep = (key: string, value: unknown) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
};

type Props = {
  plan: Plan;
  /** What is ticked, by list, as last seen in the account. */
  saved: Record<string, unknown>;
  onSave: (list: string, value: unknown) => void;
};

export function Mess({ plan, saved, onSave }: Props) {
  const { week, snack, paratha, basics, trips, pantry } = plan;
  const [today, setToday] = useState(-1);
  const [dates, setDates] = useState<number[]>([]);
  const [open, setOpen] = useState(0);
  const [weekKey, setWeekKey] = useState("");
  const [cooked, setCooked] = useState<string[]>([]);
  const [bought, setBought] = useState<string[]>([]);
  const [perParatha, setPerParatha] = useState(String(paratha.kcal));
  const [timers, setTimers] = useState<Record<string, Timer>>({});
  const [now, setNow] = useState(0);
  const [copied, setCopied] = useState("");
  const audio = useRef<AudioContext | null>(null);

  // The real date is only known in the browser. Ticks in the recipes last until the week is over.
  useEffect(() => {
    const d = new Date();
    const index = (d.getDay() + 6) % 7;
    const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - index);
    const key = `mess-${monday.getFullYear()}-${monday.getMonth() + 1}-${monday.getDate()}`;
    setToday(index);
    setDates(week.map((_, i) => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i).getDate()));
    setWeekKey(key);
    const fromHash = () => week.findIndex(({ short }) => `#${short.toLowerCase()}` === location.hash);
    setOpen(fromHash() < 0 ? index : fromHash());
    const onHash = () => { if (fromHash() >= 0) setOpen(fromHash()); };
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, [week]);

  // The account's ticks win. Ones made on this device before there was an account are sent up to it.
  useEffect(() => {
    if (!weekKey) return;
    const read = <T,>(list: string, fallback: T): T => {
      if (list in saved) return saved[list] as T;
      const here = load<T | null>(list, null);
      if (here !== null) onSave(list, here);
      return here ?? fallback;
    };
    setCooked(read<string[]>(weekKey, []));
    setBought(read<string[]>("mess-shopping", []));
    setPerParatha(read<string>("mess-paratha", String(paratha.kcal)));
  }, [saved, weekKey, onSave, paratha.kcal]);

  const save = (list: string, value: unknown) => { keep(list, value); onSave(list, value); };

  const running = Object.values(timers).some(({ end }) => end !== null);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      setTimers((all) => {
        const done = Object.entries(all).filter(([, { end }]) => end !== null && end <= t);
        if (!done.length) return all;
        return { ...all, ...Object.fromEntries(done.map(([k, v]) => [k, { ...v, end: null, left: 0 }])) };
      });
    }, 250);
    return () => clearInterval(id);
  }, [running]);

  const finished = Object.values(timers).filter(({ end, left }) => end === null && left === 0).length;
  const heard = useRef(0);
  useEffect(() => {
    if (finished > heard.current) ring();
    heard.current = finished;
  }, [finished]);

  function ring() {
    navigator.vibrate?.([300, 150, 300]);
    const ctx = audio.current;
    if (!ctx) return;
    for (let i = 0; i < 4; i++) {
      const at = ctx.currentTime + i * 0.4;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.3, at);
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.3);
      osc.connect(gain).connect(ctx.destination);
      osc.start(at);
      osc.stop(at + 0.3);
    }
  }

  function toggleTimer(key: string, label: string, minutes: number) {
    // Browsers only allow sound after a tap, so the bell is made ready here
    try {
      audio.current ??= new AudioContext();
      void audio.current.resume();
    } catch {}
    const t = Date.now();
    setNow(t);
    setTimers((all) => {
      const old = all[key];
      if (old?.end) return { ...all, [key]: { ...old, end: null, left: Math.max(1, old.end - t) } };
      const left = old?.left || minutes * 60000;
      return { ...all, [key]: { label, end: t + left, left } };
    });
  }

  const dropTimer = (key: string) => setTimers(({ [key]: _, ...rest }) => rest);

  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  const tickCooked = (id: string) => { const next = toggle(cooked, id); setCooked(next); save(weekKey, next); };
  const tickBought = (id: string) => { const next = toggle(bought, id); setBought(next); save("mess-shopping", next); };

  function choose(i: number) {
    setOpen(i);
    history.replaceState(null, "", `#${week[i].short.toLowerCase()}`);
  }

  async function copyList({ id, title, items }: Trip) {
    const left = items.filter((x) => !bought.includes(x.id));
    try {
      await navigator.clipboard.writeText(`${title}\n${left.map((x) => `- ${x.name}: ${x.buy}${x.use.startsWith("Ask") ? ` (${x.use})` : ""}`).join("\n")}`);
      setCopied(`${id} Copied`);
    } catch {
      setCopied(`${id} Couldn't copy`);
    }
    setTimeout(() => setCopied(""), 2000);
  }

  const { day, short, veg, time, gear, ahead, pot, sabzi } = week[open];
  const morning = week[open].breakfast;
  const typed = Number(perParatha);
  const validParatha = typed >= 100 && typed <= 600;
  const eachParatha = validParatha ? typed : paratha.kcal;
  const mealKcal = pot.kcal + sabzi.kcal + eachParatha;
  const mealProtein = pot.protein + sabzi.protein + paratha.protein;
  const kcal = morning.kcal + snack.kcal + 2 * mealKcal;
  const protein = morning.protein + snack.protein + 2 * mealProtein;
  const meal = `${pot.name}, ${sabzi.name.toLowerCase()}, 1 paratha`;
  const meals = [morning, { time: "1:00 pm", name: meal, kcal: mealKcal, protein: mealProtein }, snack, { time: "8:45 pm", name: meal, kcal: mealKcal, protein: mealProtein }];
  const hasTicks = cooked.some((id) => id.startsWith(`${short}-`));

  const dish = (kind: "pot" | "sabzi", { name, ingredients, steps }: Dish) => (
    <section className="mess-dish">
      <h3>{name}</h3>
      <p className="mess-makes">Makes 2 meals</p>
      <div className="mess-method">
        <div>
          <h4>Ingredients</h4>
          <ul className="mess-ticks">
            {ingredients.map((x) => {
              const id = `${short}-${kind}-${x.name}`;
              return (
                <li key={id}>
                  <label>
                    <input type="checkbox" checked={cooked.includes(id)} onChange={() => tickCooked(id)} />
                    <span>{x.name}{x.note && <small>{x.note}</small>}</span>
                    <b>{amount(x)}</b>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h4>Method</h4>
          <ol className="mess-steps">
            {steps.map(({ text, minutes, timer }, i) => {
              const id = `${short}-${kind}-step-${i}`;
              const t = timers[id];
              return (
                <li key={id}>
                  <label>
                    <input type="checkbox" checked={cooked.includes(id)} onChange={() => tickCooked(id)} aria-label={`Step ${i + 1} done`} />
                    <span className="mess-number" aria-hidden="true">{i + 1}</span>
                    <span>{text}</span>
                  </label>
                  {minutes && timer && (
                    <button type="button" className="mess-timer" data-on={t?.end ? "" : undefined} onClick={() => toggleTimer(id, `${short}: ${timer}`, minutes)}>
                      {t?.end ? `Pause ${clock(t.end - now)}` : t?.left ? `Resume ${clock(t.left)}` : t ? `Done. Start ${minutes} min again` : `Start ${minutes} min timer`}
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );

  return (
    <>
      <p className="mess-jump"><a href="#grocery">Weekly grocery list</a></p>
      <nav className="mess-week" aria-label="Day">
        {week.map((d, i) => (
          <button type="button" key={d.short} aria-pressed={open === i} aria-label={`${d.day}${today === i ? ", today" : ""}${d.veg ? ", veg day" : ""}: ${d.pot.name}`} onClick={() => choose(i)}>
            <span>{d.short}</span>
            <b>{dates[i] ?? "\u00a0"}</b>
            <i>{today === i ? "Today" : d.veg ? "Veg" : "\u00a0"}</i>
          </button>
        ))}
      </nav>

      <article className="mess-leaf" data-sunday={open === 6 ? "" : undefined}>
        <header className="mess-top">
          <p className="mess-day">{day}{veg && ", veg day"}</p>
          <h2>{pot.name}</h2>
          <p className="mess-with">with {sabzi.name.toLowerCase()} and Malabar paratha</p>
          <dl>
            <div><dt>Energy</dt><dd>{kcal.toLocaleString("en-IN")} kcal</dd></div>
            <div><dt>Protein</dt><dd>{protein} g</dd></div>
            <div><dt>Cooking</dt><dd>{time}</dd></div>
            <div><dt>Use</dt><dd>{gear}</dd></div>
            <div className="mess-ahead"><dt>The night before</dt><dd>{ahead}</dd></div>
          </dl>
        </header>

        <section className="mess-day-plan">
          <h3>Eat</h3>
          <ul className="mess-meals">
            {meals.map((m) => (
              <li key={m.time}><b>{m.time}</b><span>{m.name}</span><em>{m.kcal} kcal, {m.protein} g protein</em></li>
            ))}
          </ul>
          <label className="mess-packet">
            <span>Calories in one paratha, from your packet</span>
            <input type="number" inputMode="numeric" min={100} max={600} value={perParatha} aria-invalid={!validParatha} aria-describedby="paratha-error" onChange={(e) => { setPerParatha(e.target.value); save("mess-paratha", e.target.value); }} />
          </label>
          <p className="mess-error" id="paratha-error" aria-live="polite">{validParatha ? "" : `Enter a number from 100 to 600. Using ${paratha.kcal} for now.`}</p>
        </section>

        {dish("pot", pot)}
        {dish("sabzi", sabzi)}

        <section className="mess-basics">
          <h3>Every day</h3>
          <dl>{basics.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        </section>
        {hasTicks && (
          <button type="button" className="mess-clear" onClick={() => { const next = cooked.filter((id) => !id.startsWith(`${short}-`)); setCooked(next); save(weekKey, next); }}>
            Clear {day}&rsquo;s ticks
          </button>
        )}
      </article>

      <section className="mess-floor" id="grocery">
        <div className="mess-bill">
          <h2>Weekly grocery list</h2>
          <p>For one person. Tick things off as you buy them.</p>
          {trips.map((trip) => (
            <section key={trip.id}>
              <h3>{trip.title}</h3>
              <p className="mess-note">{trip.about}</p>
              <ul className="mess-ticks">
                {trip.items.map(({ id, name, buy, use }) => (
                  <li key={id}>
                    <label>
                      <input type="checkbox" checked={bought.includes(id)} onChange={() => tickBought(id)} />
                      <span>{name}<small>{use}</small></span>
                      <b>{buy}</b>
                    </label>
                  </li>
                ))}
              </ul>
              <div className="mess-actions">
                <button type="button" aria-live="polite" disabled={trip.items.every((x) => bought.includes(x.id))} onClick={() => copyList(trip)}>
                  {copied.startsWith(`${trip.id} `) ? copied.slice(trip.id.length + 1) : "Copy what's left"}
                </button>
              </div>
            </section>
          ))}
          <section>
            <h3>Spices, oil and salt</h3>
            <p className="mess-note">Check you have: {pantry.join(", ")}.</p>
          </section>
          <div className="mess-actions">
            <button type="button" disabled={!bought.length} onClick={() => { setBought([]); save("mess-shopping", []); }}>Clear all ticks for a new week</button>
          </div>
        </div>
      </section>

      {Object.keys(timers).length > 0 && (
        <aside className="mess-dock" aria-label="Timers">
          {Object.entries(timers).map(([key, { label, end, left }]) => (
            <div key={key} data-done={end === null && left === 0 ? "" : undefined}>
              <span role={end === null && left === 0 ? "alert" : undefined}>{label}{end === null && left === 0 ? " is done" : ""}</span>
              <b>{clock(end ? end - now : left)}</b>
              <button type="button" onClick={() => dropTimer(key)} aria-label={`Remove timer: ${label}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
          ))}
        </aside>
      )}
    </>
  );
}
