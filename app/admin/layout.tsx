import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./admin.css";
import { Admin } from "@/components/admin";

export const metadata: Metadata = {
  title: "Admin",
  description: "Private",
  robots: { index: false, follow: false },
  openGraph: { title: "Admin", description: "Private", url: "/admin/" },
};

export const viewport: Viewport = { themeColor: "#12130b" };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <Admin>{children}</Admin>;
}
