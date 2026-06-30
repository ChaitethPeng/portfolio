import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PENG Chhatith Portfolio",
  description: "Full Stack Developer, Data Analyst, and IT Lecturer portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
