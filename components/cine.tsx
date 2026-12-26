"use client";

import { useRef, useState, type CSSProperties } from "react";
import films from "@/content/films.json";

/** A ticket grows as it turns. Near an edge, nudge it so all of it stays inside the window of films. */
function nudge(slot: HTMLLIElement) {
  const box = slot.getBoundingClientRect();
  const pane = slot.parentElement!.getBoundingClientRect();
  const grow = Number(getComputedStyle(slot).getPropertyValue("--grow"));
  const by = (start: number, length: number, from: number, to: number, screen: number) => {
    const spill = (length * (grow - 1)) / 2 + 12;
    const first = start - spill;
    const last = start + length + spill;
    // Onto the screen where it can be, but never past the window's own edge, which would cut it off
    const wanted = Math.max(0, -first) + Math.min(0, screen - last);
    return Math.max(from - first, Math.min(to - last, wanted));
  };
  const { clientWidth, clientHeight } = document.documentElement;
  slot.style.setProperty("--dx", `${by(box.left, box.width, pane.left, pane.right, clientWidth)}px`);
  slot.style.setProperty("--dy", `${by(box.top, box.height, pane.top, pane.bottom, clientHeight)}px`);
}

export function Cine() {
  // Fingers cannot hover, so there a tap turns the ticket over
  const [turned, setTurned] = useState<string | null>(null);
  const roll = useRef<HTMLUListElement>(null);
  // Moving by keyboard scrolls the window too, so place the ticket again as it goes
  const settle = () => requestAnimationFrame(() => {
    const slot = roll.current?.querySelector<HTMLLIElement>("li:has(:focus-visible)");
    if (slot) nudge(slot);
  });
  const scroll = (way: number) => roll.current!.scrollBy({ left: way * roll.current!.clientWidth * 0.8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <>
      <div className="cine-head">
        <div className="marquee">
          <h2>The <span>Screening</span> Room</h2>
          <p>Every film I watched in 2026</p>
        </div>
        <div className="cine-arrows">
          <button type="button" aria-label="Earlier films" onClick={() => scroll(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H3m7-7-7 7 7 7" /></svg></button>
          <button type="button" aria-label="Later films" onClick={() => scroll(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg></button>
        </div>
      </div>
      <ul className="tickets" ref={roll} onScroll={settle} onFocus={(e) => {
        if (e.target.matches(":focus-visible")) e.currentTarget.scrollIntoView({ block: "nearest" });
        settle();
      }}>
        {films.map(({ id, title, original, year, release, director, cast, minutes, watched, where, paper, ink, accent, size }, i) => (
          <li key={id} onPointerEnter={(e) => nudge(e.currentTarget)} style={{ "--paper": paper, "--ticket-ink": ink, "--accent": accent ?? ink, "--title": `"cine-${id}"`, "--size": `${size}cqi` } as CSSProperties}>
            <button type="button" className="ticket" aria-pressed={turned === id} onClick={() => setTurned(turned === id ? null : id)}>
              <span className="ticket-front"><img src={`/cine/${id}.webp`} width={624} height={1200} alt="" loading="lazy" draggable={false} /></span>
              <span className="ticket-back">
                <span className="ticket-top"><span>The Screening Room 2026</span><span>No. {i + 1}</span></span>
                <span className="ticket-box">
                  <span className="ticket-name">
                    <span className="ticket-year">({year})</span>
                    <span className="ticket-title">{title.replace("-", "-\u2060")}</span>
                    {original && <span className="ticket-original">{original}</span>}
                  </span>
                  <span className="ticket-facts">
                    <b>Release</b><span>{release}</span>
                    <b>Director</b><span>{director}</span>
                    <b>Cast</b><span>{cast.join(", ")}</span>
                  </span>
                  <span className="ticket-stub">
                    <span><b>Watched</b>{watched}</span>
                    <span><b>Length</b>{minutes} min</span>
                    <span><b>Screen</b>{where}</span>
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
