"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { torn } from "@/components/shapes";
import { collections, colours } from "@/content/wall";

const pictures = collections.flatMap((c) => c.pictures);

/** A moodboard: collections of pictures, each with its name. Drag a picture with a mouse to move it, or open it to see it large. */
export function Wall() {
  const board = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const drag = useRef<{ x: number; y: number; dx: number; dy: number; left: number; right: number; top: number; bottom: number; moved: boolean } | null>(null);
  const top = useRef(pictures.length);
  const [open, setOpen] = useState(0);

  function lift(e: PointerEvent<HTMLAnchorElement>) {
    drag.current = null;
    if (e.pointerType === "touch" || e.button !== 0) return;
    const print = e.currentTarget;
    const wall = board.current!.getBoundingClientRect();
    const box = print.getBoundingClientRect();
    const unit = 100 / wall.width;
    const [dx, dy] = (print.dataset.moved ?? "0 0").split(" ").map(Number);
    drag.current = {
      x: e.clientX, y: e.clientY, dx, dy, moved: false,
      left: (wall.left - box.left) * unit, right: (wall.right - box.right) * unit,
      top: (wall.top - box.top) * unit, bottom: (wall.bottom - box.bottom) * unit,
    };
    print.setPointerCapture(e.pointerId);
  }

  function move(e: PointerEvent<HTMLAnchorElement>) {
    const d = drag.current;
    if (!d) return;
    const px = e.clientX - d.x;
    const py = e.clientY - d.y;
    if (!d.moved) {
      if (Math.hypot(px, py) < 5) return;
      d.moved = true;
      e.currentTarget.parentElement!.style.zIndex = String(++top.current);
      e.currentTarget.classList.add("held");
    }
    const unit = 100 / board.current!.clientWidth;
    const x = d.dx + Math.min(Math.max(px * unit, Math.min(d.left, 0)), Math.max(d.right, 0));
    const y = d.dy + Math.min(Math.max(py * unit, Math.min(d.top, 0)), Math.max(d.bottom, 0));
    // In wall widths, so it stays put when the window changes size
    e.currentTarget.style.translate = `${x}cqi ${y}cqi`;
    e.currentTarget.dataset.moved = `${x} ${y}`;
  }

  function drop(e: PointerEvent<HTMLAnchorElement>) {
    e.currentTarget.classList.remove("held");
  }

  function show(e: MouseEvent, i: number) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (drag.current?.moved) {
      drag.current = null;
      return;
    }
    setOpen(i);
    dialog.current!.showModal();
  }

  const step = (by: number) => setOpen((i) => (i + by + pictures.length) % pictures.length);
  const picture = pictures[open];

  return (
    <>
      <div className="board" ref={board}>
        <h2 className="wall-title">The Wall</h2>
        {collections.map(({ title, note, doodle, tall, pictures: pile }) => (
          <section className="collection" key={title}>
            <h3>
              {title}
              <svg viewBox="0 0 100 60" aria-hidden="true"><path d={doodle} /></svg>
            </h3>
            <p>{note}</p>
            <ul className="prints" style={{ aspectRatio: 100 / tall }}>
              {pile.map(({ src, width, height, alt, spot: [left, top, wide, tilt] }) => (
                <li key={src} style={{ left: `${left}%`, top: `${(top / tall) * 100}%`, width: `${wide}%` }}>
                  <a
                    className="print"
                    href={src}
                    style={{ "--tilt": `${tilt}deg` } as CSSProperties}
                    draggable={false}
                    onPointerDown={lift}
                    onPointerMove={move}
                    onPointerUp={drop}
                    onPointerCancel={drop}
                    onClick={(e) => show(e, pictures.findIndex((p) => p.src === src))}
                  >
                    <img src={src} width={width} height={height} alt={alt} loading="lazy" draggable={false} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section className="collection colours">
          <h3>Colours</h3>
          <p>picked from the covers</p>
          <ul className="swatches">
            {colours.map((colour, i) => (
              <li key={colour}>
                <span style={{ background: colour, clipPath: torn(0.86, i + 3) }} />
                <code>{colour}</code>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <dialog
        className="viewer"
        ref={dialog}
        aria-label="Picture"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <figure>
          <img key={picture.src} src={picture.src} width={picture.width} height={picture.height} alt={picture.alt} loading="lazy" />
          <figcaption aria-live="polite"><a href={picture.href}>{picture.credit}</a></figcaption>
        </figure>
        <div className="viewer-buttons">
          <button type="button" onClick={() => step(-1)}>Previous</button>
          <button type="button" onClick={() => step(1)}>Next</button>
          <button type="button" onClick={() => dialog.current!.close()}>Close</button>
        </div>
      </dialog>
    </>
  );
}
