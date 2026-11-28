import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mana Millets Mana Aarogyam",
  description: "Millet-based food, thoughtfully made for everyday health.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
