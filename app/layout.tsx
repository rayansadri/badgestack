import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Badgeforge",
  description: "Premium embeddable badges for founders, startups, creators, and indie products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
