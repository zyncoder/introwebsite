import type { Metadata } from "next";
import "./bingo.css";
import { Bingo } from "@/components/bingo";

export const metadata: Metadata = { title: "2027 goals bingo" };

export default function Page() {
  return <Bingo />;
}
