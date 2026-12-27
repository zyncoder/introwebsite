import type { Metadata, Viewport } from "next";
import "./mess.css";
import { Footer } from "@/components/footer";
import { Mess } from "@/components/mess";

const title = "The Mess";
const description = "A week of home cooking, mostly in the air fryer: recipes, timers and a grocery list.";

export const metadata: Metadata = {
  title: `${title}, by Rajeev Roy`,
  description,
  // Reached only by its address: nothing on the site links here, and search engines are asked to leave it out
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Rajeev Roy",
    title,
    description,
    url: "/mess/",
    images: [{ url: "/assets/preview.jpg", width: 1200, height: 630, alt: "I build for you as you want" }],
  },
};

export const viewport: Viewport = { themeColor: "#b4cdb8" };

export default function MessPage() {
  return (
    <>
      <main className="mess">
        <header className="mess-head">
          <a href="/">Rajeev Roy</a>
          <h1>The Mess</h1>
          <p>Cooked once a day, mostly in the air fryer</p>
        </header>
        <Mess />
      </main>
      <Footer />
    </>
  );
}
