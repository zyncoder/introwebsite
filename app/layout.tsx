import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rajeev Roy",
  description: "Rajeev Roy: I build for you as you want. Tools and writing.",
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
