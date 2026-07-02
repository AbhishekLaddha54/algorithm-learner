import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Algorithm MCQ Self-Evaluator",
  description: "Test your understanding of algorithms with AI-generated multiple-choice questions.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-50 antialiased">{children}</body>
    </html>
  );
}
