import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REP vs DEM — The People's Arena",
  description:
    "Two sides. One arena. REP vs DEM is a community-powered cultural face-off built around the stories, symbols, and energy of the American political divide.",
  openGraph: {
    title: "REP vs DEM — The People's Arena",
    description: "Two sides. One arena. Pick a side. Make your voice part of the story.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
