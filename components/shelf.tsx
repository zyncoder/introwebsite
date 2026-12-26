"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type TouchEvent } from "react";
import { books } from "@/content/shelf";

const count = books.length;
/** Steps from the pulled-out book to this one, going whichever way round is shorter. */
const steps = (i: number, at: number) => ((i - at + count + Math.floor(count / 2)) % count) - Math.floor(count / 2);

/** How far the middle of a book stands from the middle of the shelf, without the gaps. A book is 900 tall. */
function place(i: number, at: number) {
  const away = steps(i, at);
  if (!away) return 0;
  const side = Math.sign(away);
  let x = 340;
  for (let k = side; k !== away; k += side) x += books[(at + k + count) % count].spine;
  return side * (x + books[i].spine / 2);
}

export function Shelf() {
  const [{ at, before }, setAt] = useState({ at: 0, before: 0 });
  const grab = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const list = useRef<HTMLOListElement>(null);

  const pull = (next: number) => setAt((s) => ({ at: (next + count) % count, before: s.at }));
  const turn = (by: number) => setAt((s) => ({ at: (s.at + by + count) % count, before: s.at }));

  function keys(e: KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const by = e.key === "ArrowRight" ? 1 : -1;
    turn(by);
    list.current!.querySelectorAll("button")[(at + by + count) % count].focus({ preventScroll: true });
  }

  // Dragging sideways turns to the next book: a mouse through pointer events, fingers through touch events
  function release(x: number, y: number) {
    if (!grab.current) return;
    const dx = x - grab.current.x;
    const dy = y - grab.current.y;
    grab.current = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    dragged.current = true;
    setTimeout(() => (dragged.current = false));
    turn(dx < 0 ? 1 : -1);
  }
  const mouse = (e: PointerEvent) => e.pointerType !== "touch" && e.button === 0;

  const book = books[at];
  return (
    <>
      <ol
        className="shelf-books"
        ref={list}
        onKeyDown={keys}
        onPointerDown={(e) => { if (mouse(e)) grab.current = { x: e.clientX, y: e.clientY }; }}
        onPointerUp={(e) => { if (mouse(e)) release(e.clientX, e.clientY); }}
        onPointerLeave={(e) => { if (e.pointerType !== "touch") grab.current = null; }}
        onTouchStart={(e: TouchEvent) => (grab.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null)}
        onTouchEnd={(e: TouchEvent) => release(e.changedTouches[0].clientX, e.changedTouches[0].clientY)}
      >
        {books.map(({ id, title, author, cover, spine }, i) => {
          const away = steps(i, at);
          // A book that goes round the end fades in on the other side instead of flying across
          const round = Math.abs(away - steps(i, before)) > count / 2;
          return (
            <li key={`${id}${round ? at : ""}`} className={round ? "round" : undefined} style={{ "--x": place(i, at), "--gaps": away, "--cover": cover, "--spine": spine, zIndex: away ? undefined : 1 } as CSSProperties}>
              <button type="button" aria-label={`${title}, by ${author}`} aria-pressed={!away} tabIndex={away ? -1 : 0} onClick={() => { if (!dragged.current) pull(i); }}>
                <span className="book">
                  <img className="book-spine" src={`/shelf/${id}-spine.webp`} width={spine} height={900} alt="" draggable={false} />
                  <img className="book-cover" src={`/shelf/${id}-cover.webp`} width={cover} height={900} alt="" loading="lazy" draggable={false} />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="shelf-plate"><span>Books I’d hand to a friend</span></p>
      <div className="shelf-card">
        <button type="button" aria-label="Previous book" onClick={() => turn(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H3m7-7-7 7 7 7" /></svg></button>
        <div aria-live="polite">
          <h3>{book.title}</h3>
          <p>{book.author}, {book.year}</p>
        </div>
        <button type="button" aria-label="Next book" onClick={() => turn(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg></button>
      </div>
    </>
  );
}
