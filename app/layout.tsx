import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VIR STUDIO AI CLOUD",
  description: "Your bilingual AI content studio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="gu">
      <body>{children}</body>
    </html>
  );
}
