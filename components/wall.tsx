"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type TouchEvent } from "react";
import { torn } from "@/components/shapes";
import { pieces, tall as boardTall } from "@/content/board";
import { collections, colours } from "@/content/wall";

const file = (folder: string, id: number) => `/wall/${folder}/${id}.webp`;

/** A moodboard, with archives below it. Drag any picture with a mouse to move it. Opening an archive cover goes through the whole archive. */
export function Wall() {
  const board = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const drag = useRef<{ x: number; y: number; dx: number; dy: number; left: number; right: number; top: number; bottom: number; moved: boolean } | null>(null);
  const top = useRef(30);
  const strip = useRef<HTMLOListElement>(null);
  const swipe = useRef<number | null>(null);
  const [open, setOpen] = useState<{ collection: number; at: number } | null>(null);

  function lift(e: PointerEvent<HTMLElement>) {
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

  function move(e: PointerEvent<HTMLElement>) {
    const d = drag.current;
    // Only while the button is held, not when the mouse passes over later
    if (!d || !e.buttons) return;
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

  function drop(e: PointerEvent<HTMLElement>) {
    e.currentTarget.classList.remove("held");
  }

  function show(e: MouseEvent, collection: number, id: number) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (drag.current?.moved) {
      drag.current = null;
      return;
    }
    setOpen({ collection, at: collections[collection].covers.findIndex((c) => c[0] === id) });
    dialog.current!.showModal();
  }

  const shown = open && collections[open.collection];
  const cover = shown && shown.covers[open.at];
  const step = (by: number) => setOpen((o) => o && { ...o, at: (o.at + by + collections[o.collection].covers.length) % collections[o.collection].covers.length });

  useEffect(() => {
    if (!open) return;
    // Keep the current cover in the middle of the strip, and have its neighbours ready
    const row = strip.current!;
    const thumb = row.children[open.at] as HTMLElement;
    row.scrollLeft = thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2;
    const { covers, folder } = collections[open.collection];
    for (const by of [1, -1]) new Image().src = file(folder, covers[(open.at + by + covers.length) % covers.length][0]);
  }, [open]);

  function swiped(e: TouchEvent) {
    if (swipe.current === null) return;
    const by = e.changedTouches[0].clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(by) > 40) step(by < 0 ? 1 : -1);
  }

  return (
    <>
      <div className="board" ref={board}>
        <h2 className="wall-title">The Wall</h2>
        <ul className="pieces" style={{ "--wide-tall": boardTall.wide, "--narrow-tall": boardTall.narrow } as CSSProperties}>
          {pieces.map(({ name, alt, width, height, cut, moves, wide, narrow }) => (
            <li
              key={name}
              style={{
                "--wx": wide[0], "--wy": wide[1], "--ww": wide[2], "--wt": `${wide[3]}deg`,
                "--nx": narrow[0], "--ny": narrow[1], "--nw": narrow[2], "--nt": `${narrow[3]}deg`,
              } as CSSProperties}
            >
              <div className={cut ? "print cut" : "print"} onPointerDown={lift} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop}>
                <picture>
                  {moves && <source media="(prefers-reduced-motion: reduce)" srcSet={`/wall/board/${name}-still.webp`} />}
                  <img src={`/wall/board/${name}.webp`} width={width} height={height} alt={alt} loading="lazy" draggable={false} />
                </picture>
              </div>
            </li>
          ))}
        </ul>
        <section className="collection colours">
          <h3>Colours</h3>
          <p>picked from the board</p>
          <ul className="swatches">
            {colours.map((colour, i) => (
              <li key={colour}>
                <span style={{ background: colour, clipPath: torn(0.86, i + 3) }} />
                <code>{colour}</code>
              </li>
            ))}
          </ul>
        </section>
        {collections.map(({ title, folder, note, doodle, covers, tall, picks }, collection) => (
          <section className="collection" key={title}>
            <h3>
              {title}
              <svg viewBox="0 0 100 60" aria-hidden="true"><path d={doodle} /></svg>
            </h3>
            <p>{note}</p>
            <ul className="prints" style={{ aspectRatio: 100 / tall }}>
              {picks.map(({ id, alt, spot: [left, top, wide, tilt] }) => {
                const [, width, height] = covers.find((c) => c[0] === id)!;
                return (
                  <li key={id} style={{ left: `${left}%`, top: `${(top / tall) * 100}%`, width: `${wide}%` }}>
                    <a
                      className="print"
                      href={file(folder, id)}
                      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
                      draggable={false}
                      onPointerDown={lift}
                      onPointerMove={move}
                      onPointerUp={drop}
                      onPointerCancel={drop}
                      onClick={(e) => show(e, collection, id)}
                    >
                      <img src={file(folder, id)} width={width} height={height} alt={alt} loading="lazy" draggable={false} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <dialog
        className="viewer"
        ref={dialog}
        aria-label={shown ? `${shown.title} covers` : "Covers"}
        onClose={() => setOpen(null)}
        onClick={(e) => (e.target as HTMLElement).matches(".viewer, .viewer-stage") && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          step(e.key === "ArrowRight" ? 1 : -1);
        }}
      >
        {shown && cover && (
          <>
            <div className="viewer-stage" onTouchStart={(e) => (swipe.current = e.touches.length === 1 ? e.touches[0].clientX : null)} onTouchEnd={swiped}>
              <img key={cover[0]} src={file(shown.folder, cover[0])} width={cover[1]} height={cover[2]} alt={`Cover of ${shown.name}, ${cover[3]}`} />
            </div>
            <p className="viewer-caption" aria-live="polite">
              <a href={shown.source(cover[0])}>{`${shown.name}, ${cover[3]}`}</a> <span>{`${open.at + 1} of ${shown.covers.length}`}</span>
            </p>
            <div className="viewer-buttons">
              <button type="button" onClick={() => step(-1)}>Previous</button>
              <button type="button" onClick={() => step(1)}>Next</button>
              <button type="button" onClick={() => dialog.current!.close()}>Close</button>
            </div>
            <ol className="viewer-strip" ref={strip}>
              {shown.covers.map(([id, width, height, issue], at) => (
                <li key={id}>
                  <button type="button" aria-label={issue} aria-current={at === open.at || undefined} tabIndex={at === open.at ? 0 : -1} onClick={() => setOpen({ ...open, at })}>
                    <img src={file(`${shown.folder}/thumbs`, id)} width={width} height={height} alt="" loading="lazy" />
                  </button>
                </li>
              ))}
            </ol>
          </>
        )}
      </dialog>
    </>
  );
}
