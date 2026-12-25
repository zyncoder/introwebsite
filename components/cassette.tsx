"use client";

import { useEffect, useRef, useState } from "react";
import { song } from "@/content/song";

const YOUTUBE = "https://www.youtube-nocookie.com";
const spokes = [0, 60, 120];

/** A cassette in the corner. Pressing it opens the song's video, pressing again stops it. Nothing loads from YouTube before that. */
export function Cassette() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!open) return;
    // The video says when it plays and pauses, so the reels turn only with the music
    function hear(e: MessageEvent) {
      if (e.origin !== YOUTUBE || e.source !== frame.current?.contentWindow || typeof e.data !== "string") return;
      try {
        const state = JSON.parse(e.data).info?.playerState;
        if (typeof state === "number") setPlaying(state === 1);
      } catch {}
    }
    window.addEventListener("message", hear);
    return () => {
      window.removeEventListener("message", hear);
      setPlaying(false);
    };
  }, [open]);

  return (
    <aside className="tape" aria-label="On loop right now">
      {open && (
        <div className="tape-player">
          <iframe
            ref={frame}
            src={`${YOUTUBE}/embed/${song.youtube}?autoplay=1&loop=1&playlist=${song.youtube}&playsinline=1&rel=0&enablejsapi=1`}
            title={`${song.title} by ${song.artist}`}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), YOUTUBE)}
          />
          <p>{song.title}<br />{song.artist}</p>
        </div>
      )}
      <button
        type="button"
        className="tape-button"
        aria-expanded={open}
        aria-label={`${open ? "Stop" : "Play"} ${song.title} by ${song.artist}`}
        data-playing={playing || undefined}
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 170 108" aria-hidden="true">
          <path className="tape-shell" d="M10 3H160Q167 3 167 10V98Q167 105 160 105H10Q3 105 3 98V10Q3 3 10 3Z" />
          <path className="tape-label" d="M13 12H157V80H13Z" />
          <path className="tape-stripe" d="M13 49H157V80H13Z" />
          <text x="85" y="28">{song.title}</text>
          <text className="tape-artist" x="85" y="44">{song.artist}</text>
          <rect className="tape-window" x="36" y="50" width="98" height="28" rx="14" />
          {[52, 118].map((x) => (
            <g className="tape-reel" key={x}>
              <circle cx={x} cy="64" r="10" />
              {spokes.map((turn) => <path key={turn} d={`M${x} 55V73`} transform={`rotate(${turn} ${x} 64)`} />)}
              <circle className="tape-hub" cx={x} cy="64" r="4" />
            </g>
          ))}
          <path className="tape-sign" d={open ? "M79 58H91V70H79Z" : "M80 57L93 64L80 71Z"} />
          <path className="tape-foot" d="M40 105L46 87H124L130 105" />
        </svg>
      </button>
    </aside>
  );
}
