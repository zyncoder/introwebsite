"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { perforated, torn } from "@/components/shapes";
import { pictures, type Picture } from "@/content/wall";

/** The outline of the paper, and of the picture printed on it where a tear shows the paper's white core. */
function cut({ kind, width, height, crop }: Picture, seed: number): CSSProperties {
  const ratio = crop ?? width / height;
  const shape = { "--ratio": ratio } as Record<string, string | number>;
  if (kind === "poster" || kind === "strip") {
    const depth = kind === "poster" ? 1.6 : 2;
    shape["--cut"] = torn(ratio, seed, "trbl", depth);
    shape["--picture"] = torn(ratio, seed + 40, "trbl", depth * 2);
  }
  if (kind === "page") shape["--cut"] = torn(ratio, seed, "l", 5);
  if (kind === "stamp") shape["--cut"] = perforated(ratio);
  if (kind === "sticker") shape["--cut"] = "circle(50%)";
  return shape as CSSProperties;
}

/** Pictures taped to a wall. Drag one with a mouse to move it, or open it to see it large. */
export function Wall() {
  const board = useRef<HTMLUListElement>(null);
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
      <ul className="prints" ref={board}>
        {pictures.map((it, i) => {
          const { src, width, height, alt, kind, focus, wide, phone } = it;
          return (
          <li
            key={src}
            style={{
              "--wide-x": wide[0], "--wide-y": wide[1], "--wide-w": wide[2], "--wide-tilt": `${wide[3]}deg`,
              "--phone-x": phone[0], "--phone-y": phone[1], "--phone-w": phone[2], "--phone-tilt": `${phone[3]}deg`,
            } as CSSProperties}
          >
            <a className={`print ${kind}`} style={cut(it, i + 1)} href={src} draggable={false} onPointerDown={lift} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop} onClick={(e) => show(e, i)}>
              <span className="edge">
                <span className="stock">
                  <img src={src} width={width} height={height} alt={alt} style={{ objectPosition: focus }} loading="lazy" draggable={false} />
                </span>
              </span>
            </a>
          </li>
          );
        })}
      </ul>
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
