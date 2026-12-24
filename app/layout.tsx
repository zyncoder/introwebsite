import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  // Where shared links find the preview pictures. Change this if the site moves to its own domain.
  metadataBase: new URL("https://introwebsite.rajeevroyuni.workers.dev"),
  title: "Rajeev Roy",
  description: "Rajeev Roy: I build for you as you want. Tools and writing.",
  openGraph: {
    type: "website",
    siteName: "Rajeev Roy",
    title: "Rajeev Roy",
    description: "I build for you as you want. Tools and writing.",
    url: "/",
    images: [{ url: "/assets/preview.jpg", width: 1200, height: 630, alt: "I build for you as you want" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/assets/imgs/logo/favicon.png" },
};

export const viewport: Viewport = { themeColor: "#12130b" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
