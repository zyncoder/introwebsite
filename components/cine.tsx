"use client";

import { useRef, useState, type CSSProperties } from "react";
import films from "@/content/films.json";

/** How many tickets show before the rest are asked for: four rows. */
const FIRST = 40;

/** A ticket grows as it turns. Near an edge, nudge it so all of it stays on screen. */
function nudge(slot: HTMLLIElement) {
  const box = slot.getBoundingClientRect();
  const grow = Number(getComputedStyle(slot).getPropertyValue("--grow"));
  const by = (start: number, length: number, room: number) => {
    const spill = (length * (grow - 1)) / 2 + 12;
    return Math.max(0, spill - start) + Math.min(0, room - (start + length + spill));
  };
  slot.style.setProperty("--dx", `${by(box.left, box.width, document.documentElement.clientWidth)}px`);
  slot.style.setProperty("--dy", `${by(box.top, box.height, window.innerHeight)}px`);
}

export function Cine() {
  // Fingers cannot hover, so there a tap turns the ticket over
  const [turned, setTurned] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const roll = useRef<HTMLUListElement>(null);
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
      <ul className="tickets" ref={roll}>
        {films.map(({ id, title, original, year, release, director, cast, minutes, watched, where, paper, ink, accent, size }, i) => (
          <li key={id} hidden={!all && i >= FIRST} onPointerEnter={(e) => nudge(e.currentTarget)} onFocus={(e) => nudge(e.currentTarget)} style={{ "--paper": paper, "--ticket-ink": ink, "--accent": accent ?? ink, "--title": `"cine-${id}"`, "--size": `${size}cqi` } as CSSProperties}>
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
      <button type="button" className="cine-more" aria-expanded={all} onClick={() => {
        setAll(!all);
        // Closing the list would leave the reader far below it
        if (all) roll.current!.closest("section")!.scrollIntoView();
      }}>{all ? "Show fewer" : `Show all ${films.length} films`}</button>
    </>
  );
}
