import { place, say, sundays, thisWeek, type Draw, type Square } from "@/lib/bingo";

/** One unfinished square a week, picked by chance, with one small thing to do for it. */
export function SundayDraw({ squares, draws, busy, onDraw, onPick }: { squares: Square[]; draws: Draw[]; busy: boolean; onDraw: () => void; onPick: (square: number) => void }) {
  const week = thisWeek();
  const drawn = new Map(draws.map((d) => [d.week, squares[d.square]]));
  const now = week ? drawn.get(week) : undefined;

  return (
    <section className="bingo-panel bingo-draw" aria-labelledby="bingo-draw">
      <div>
        <h2 id="bingo-draw">Sunday draw</h2>
        {now ? (
          <>
            <p>This week: <b>{now.label}</b>. {now.prompt}</p>
            <button type="button" className="is-main" onClick={() => onPick(now.square)}>Open the square</button>
          </>
        ) : week ? (
          <>
            <p>Draw one unfinished square, and do its small task this week.</p>
            <button type="button" className="is-main" disabled={busy} onClick={onDraw}>{busy ? "Drawing…" : "Draw this week's square"}</button>
          </>
        ) : <p>The first draw is on Sunday, {say(sundays[0], { day: "numeric", month: "long" })}.</p>}
      </div>
      <ol>
        {sundays.map((day) => {
          const s = drawn.get(day);
          return (
            <li key={day} title={s ? `${say(day)}: ${s.label}` : say(day)} data-now={day === week || undefined}>
              {s ? <><span aria-hidden="true">{place(s.square)}</span><span className="bingo-hidden">{say(day)}: {s.label}</span></> : <span className="bingo-hidden">{say(day)}: no draw</span>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
