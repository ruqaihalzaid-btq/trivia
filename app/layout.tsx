import type { Metadata } from "next";
import { Bowlby_One, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Bowlby_One({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Marquee Trivia",
  description: "Ten questions, twenty seconds each, one 50/50. A trivia game styled like a lit theatre marquee.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
