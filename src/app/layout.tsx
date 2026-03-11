import type { Metadata } from "next";
import { Josefin_Sans, Anton, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const josefinSans = Josefin_Sans({
  variable: "--font-josefin",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Fajla Rabby — Backend Developer",
  description:
    "Backend Software Engineer specializing in Laravel, Redis, Docker, and AI integrations. Building scalable systems that work smoothly and efficiently.",
  keywords: [
    "Fajla Rabby",
    "Backend Developer",
    "Laravel Developer",
    "PHP Developer",
    "Software Engineer",
  ],
  openGraph: {
    title: "Fajla Rabby — Backend Developer",
    description:
      "Backend Software Engineer building scalable systems with Laravel, Redis, Docker, and AI integrations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${josefinSans.variable} ${anton.variable} ${jetbrainsMono.variable} antialiased`}
        style={{ fontFamily: "'Josefin Sans', sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
