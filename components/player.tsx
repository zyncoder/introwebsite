"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { song } from "@/content/song";

const YOUTUBE = "https://www.youtube-nocookie.com";
const PAUSED = 2;
const PLAYING = 1;

/**
 * The song on loop, in the corner. Nothing loads from YouTube until it is played.
 * YouTube asks for its video to stay in view while it plays, so it shows above the player and goes away on pause.
 */
export function Player() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [started, setStarted] = useState(false);
  // Until someone chooses, the card is out on wide screens and tucked behind the disc on phones
  const [open, setOpen] = useState<boolean | null>(null);
  const [wide, setWide] = useState(true);
  const [state, setState] = useState(-1);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);

  const playing = state === PLAYING;
  const shown = open ?? wide;

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (min-height: 501px)");
    const measure = () => setWide(query.matches);
    measure();
    query.addEventListener("change", measure);
    return () => query.removeEventListener("change", measure);
  }, []);

  useEffect(() => {
    if (!started) return;
    function hear(e: MessageEvent) {
      if (e.origin !== YOUTUBE || e.source !== frame.current?.contentWindow || typeof e.data !== "string") return;
      try {
        const info = JSON.parse(e.data).info;
        if (typeof info?.playerState === "number") setState(info.playerState);
        if (typeof info?.muted === "boolean") setMuted(info.muted);
        if (typeof info?.currentTime === "number") setTime(info.currentTime);
        if (info?.duration > 0) setLength(info.duration);
      } catch {}
    }
    window.addEventListener("message", hear);
    return () => window.removeEventListener("message", hear);
  }, [started]);

  const post = (message: object) => frame.current?.contentWindow?.postMessage(JSON.stringify({ id: 1, channel: "widget", ...message }), YOUTUBE);
  const tell = (func: string, ...args: unknown[]) => post({ event: "command", func, args });

  function seek(to: number) {
    const at = Math.min(Math.max(to, 0), length);
    setTime(at);
    tell("seekTo", at, true);
  }

  return (
    <aside className="player" aria-label="On loop right now" data-open={open ?? undefined} data-playing={playing || undefined}>
      {started && (
        <div className="player-video" hidden={state === PAUSED}>
          <iframe
            ref={frame}
            src={`${YOUTUBE}/embed/${song.youtube}?autoplay=1&loop=1&playlist=${song.youtube}&controls=0&playsinline=1&rel=0&enablejsapi=1`}
            title={`${song.title} by ${song.artist}`}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => post({ event: "listening" })}
          />
        </div>
      )}
      <div className="player-row">
        <button type="button" className="player-disc" aria-expanded={shown} aria-label={`${shown ? "Hide" : "Show"} the music player`} onClick={() => setOpen(!shown)}>
          <img src={song.art} width={320} height={320} alt="" />
        </button>
        <div className="player-card">
          <p><strong>{song.title}</strong>{song.artist}</p>
          <button type="button" className="player-mute" aria-label={muted ? "Unmute" : "Mute"} disabled={!started} onClick={() => { tell(muted ? "unMute" : "mute"); setMuted(!muted); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9H8L13 4.500V19.500L8 15H4Z" />
              <path className="line" d={muted ? "M16.500 9.500L21.500 14.500M21.500 9.500L16.500 14.500" : "M16 9Q18 12 16 15M18.500 6.500Q22.500 12 18.500 17.500"} />
            </svg>
          </button>
          <input
            type="range"
            aria-label="Position in the song"
            aria-valuetext={`${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, "0")}`}
            min={0}
            max={length || 1}
            step={1}
            value={time}
            disabled={!length}
            style={{ "--done": `${length ? (time / length) * 100 : 0}%` } as CSSProperties}
            onChange={(e) => seek(Number(e.target.value))}
          />
          <div className="player-buttons">
            <button type="button" aria-label="Back 10 seconds" disabled={!length} onClick={() => seek(time - 10)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.500V18.500L2 12ZM22 5.500V18.500L12 12Z" /></svg>
            </button>
            <button
              type="button"
              aria-label={`${playing ? "Pause" : "Play"} ${song.title} by ${song.artist}`}
              onClick={() => (started ? tell(playing ? "pauseVideo" : "playVideo") : setStarted(true))}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={playing ? "M6 4H10V20H6ZM14 4H18V20H14Z" : "M6 3L20 12L6 21Z"} /></svg>
            </button>
            <button type="button" aria-label="Forward 10 seconds" disabled={!length} onClick={() => seek(time + 10)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5.500V18.500L12 12ZM12 5.500V18.500L22 12Z" /></svg>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
