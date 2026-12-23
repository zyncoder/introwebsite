import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found, Rajeev Roy" };

export default function NotFound() {
  return (
    <main className="section">
      <div className="container section-inner">
        <h1 className="section-title">Not <span className="cutout">here</span></h1>
        <p className="section-body">This page doesn’t exist. <Link href="/">Go home</Link></p>
      </div>
    </main>
  );
}
