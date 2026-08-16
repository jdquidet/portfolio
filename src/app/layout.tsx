import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio | Jan Albert",
  description: "Jan Albert Quidet's portfolio, pursuing a career in full-stack software engineering",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen font-sans antialiased selection:bg-[#D32F2F] selection:text-white">
        <div className="mx-auto max-w-5xl border-x border-(--border-grid) min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
