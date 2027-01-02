import type { Metadata } from "next";
import "./mess.css";
import { MessPage } from "@/components/mess-page";

export const metadata: Metadata = { title: "The Mess" };

export default function Page() {
  return <MessPage />;
}
