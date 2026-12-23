"use client";

import { useRef, useState, type FormEvent } from "react";
import { tools } from "@/content/tools";

type Entry = { id: number; input: string; output: string };

const names = tools.map((t) => t.command).join("  ");

function run(input: string): { output: string; href?: string } {
  const [verb, ...rest] = input.toLowerCase().split(/\s+/);
  const wanted = (verb === "open" ? rest : [verb, ...rest]).join("");
  const tool = tools.find((t) => t.command === wanted);
  if (tool) return { output: `opening ${tool.command}`, href: tool.href };
  if (verb === "ls") return { output: names };
  if (verb === "help") return { output: `type a name to open it: ${names}\nls     list them\nclear  tidy up` };
  if (verb === "open") return { output: rest.length ? `no tool called ${rest.join(" ")}. try: ${names}` : `open what? try: ${names}` };
  return { output: `${verb}: not found. try: help` };
}

/** The live prompt at the foot of the tools terminal. */
export function Prompt() {
  const [log, setLog] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  const [recall, setRecall] = useState(0);
  const nextId = useRef(0);

  function submit(event: FormEvent) {
    event.preventDefault();
    const input = value.trim();
    setValue("");
    setRecall(0);
    if (!input) return;
    if (input.toLowerCase() === "clear") return setLog([]);
    const { output, href } = run(input);
    setLog((entries) => [...entries, { id: nextId.current++, input, output }].slice(-6));
    if (href) window.location.assign(href);
  }

  function step(by: number) {
    const to = Math.min(Math.max(recall + by, 0), log.length);
    setRecall(to);
    setValue(to ? log[log.length - to].input : "");
  }

  return (
    <div className="term-live">
      <div role="log">
        {log.map(({ id, input, output }) => (
          <div key={id}>
            <p className="term-line">{input}</p>
            <p className="term-output">{output}</p>
          </div>
        ))}
      </div>
      <form className="term-line" onSubmit={submit}>
        <input
          aria-label="Type the name of a tool to open it, or help"
          placeholder="type drinkif, or help"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
            e.preventDefault();
            step(e.key === "ArrowUp" ? 1 : -1);
          }}
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          enterKeyHint="go"
          spellCheck={false}
        />
      </form>
    </div>
  );
}
