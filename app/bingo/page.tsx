import type { Metadata, Viewport } from "next";
import "./bingo.css";
import { Bingo } from "@/components/bingo";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "2027 goals bingo, by Rajeev Roy",
  // Private: nothing public links here, and only members can open it
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9c623" },
    { media: "(prefers-color-scheme: dark)", color: "#141d5e" },
  ],
};

export default function BingoPage() {
  return (
    <>
      <main className="bingo">
        <div className="bingo-page">
          <a href="/">Rajeev Roy</a>
          <h1>2027 goals bingo</h1>
          <Bingo />
        </div>
      </main>
      <Footer />
    </>
  );
}
