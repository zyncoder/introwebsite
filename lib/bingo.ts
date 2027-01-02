import { supabase } from "@/lib/supabase";

export type Entry = { id: string; day: string; amount: number; note: string; created_at: string };
export type Square = { square: number; label: string; goal: string; target: number; unit: string; prompt: string; proof: string; combo: boolean; log: Entry[] };
export type Draw = { week: string; square: number };

const YEAR = 2027;
export const firstDay = `${YEAR}-01-01`;
export const lastDay = `${YEAR}-12-31`;
const DAY = 864e5;
const at = (day: string) => Date.parse(`${day}T00:00Z`);

/** Today where you are, held inside the year of the card. */
export function today() {
  const day = new Date().toLocaleDateString("en-CA");
  return day < firstDay ? firstDay : day > lastDay ? lastDay : day;
}

export const say = (day: string, style: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" }) =>
  new Date(at(day)).toLocaleDateString("en-IN", { ...style, timeZone: "UTC" });

const tidy = (n: number) => Math.round(n * 100) / 100;
export const count = (s: Square) => tidy(s.log.reduce((sum, e) => sum + e.amount, 0));
export const done = (s: Square) => count(s) >= s.target;
export const inOrder = (log: Entry[]) => [...log].sort((a, b) => a.day.localeCompare(b.day) || a.created_at.localeCompare(b.created_at));

/** The day the running total reached the target. */
export function doneOn(s: Square) {
  let sum = 0;
  return inOrder(s.log).find((e) => tidy((sum += e.amount)) >= s.target)?.day;
}

/** Every Sunday of the year, and the one that opened this week, if the year has had one yet. */
export const sundays = Array.from({ length: 52 }, (_, i) => new Date(at(`${YEAR}-01-03`) + i * 7 * DAY).toISOString().slice(0, 10));
export const thisWeek = () => sundays.findLast((day) => day <= today());

/** A square's place on the card, as you'd write it in a small box. */
export const place = (square: number) => "BINGO"[square % 5] + (Math.floor(square / 5) + 1);

const words = ["Done", "Ho gaya", "Darun!", "Sorted", "Khatam"];
export const sticker = (square: number) => words[(Math.floor(square / 5) + (square % 5)) % 5];

const five = [0, 1, 2, 3, 4];
export const lines = [
  // Rows, then columns, in the order the prizes are kept
  ...five.map((a) => five.map((b) => a * 5 + b)),
  ...five.map((a) => five.map((b) => b * 5 + a)),
  [0, 6, 12, 18, 24],
  [4, 8, 12, 16, 20],
];

/** How much of the year has gone, today included, from 0 to 1. */
export const gone = () => ((at(today()) - at(firstDay)) / DAY + 1) / 365;

/** Where a counted goal stands against an even pace through the year. */
export function pace(s: Square) {
  const so = count(s), due = s.target * gone();
  const behind = Math.max(0, Math.floor(due) - so), ahead = Math.max(0, Math.floor(so - due));
  const left = s.target - so, weeks = Math.max(1, (at(lastDay) - at(today())) / DAY + 1) / 7;
  const a = left / weeks, neat = (n: number) => String(Math.round(n * 10) / 10);
  const need = left <= 0 ? ""
    : weeks < 1 || a >= 1 ? `About ${neat(weeks < 1 ? left : a)} a week to finish in time`
    : a * 4.35 >= 1 ? `About ${neat(a * 4.35)} a month to finish in time`
    : `One every ${Math.floor(1 / a)} weeks to finish in time`;
  return { behind: tidy(behind), ahead, need, status: left <= 0 ? "Done" : behind ? `${tidy(behind)} behind` : ahead ? `${ahead} ahead` : "On pace" };
}

/** The card, each square with its entries. */
export const loadSquares = () => supabase.from("bingo_squares")
  .select("square, label, goal, target, unit, prompt, proof, combo, log:bingo_log(id, day, amount, note, created_at)").order("square");
