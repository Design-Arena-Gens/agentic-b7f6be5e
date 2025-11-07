import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ETCP Wireframe Specification",
  description: "Detailed text-based wireframe for ETCP landing page",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
