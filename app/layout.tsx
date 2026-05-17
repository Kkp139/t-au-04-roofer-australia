import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Peak Roofing | Licensed Roofer | Brisbane, Queensland",
  description: "Peak Roofing — licensed roofers in Brisbane and SE Queensland. Roof replacements, repairs, re-roofing, gutters, Colorbond and tile roofing. Free roof inspection. QBCC licensed. 10-year workmanship warranty.",
  keywords: "roofer Brisbane, roof replacement Brisbane, roof repairs Queensland, Colorbond roofing Brisbane, tile roofing, gutter replacement, re-roofing Brisbane, QBCC licensed roofer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
