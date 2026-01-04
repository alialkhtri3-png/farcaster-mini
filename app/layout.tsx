import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Farcaster Mini App",
  description: "A Farcaster Mini App built with Next.js",
  other: {
    "fc:frame": "vNext",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

