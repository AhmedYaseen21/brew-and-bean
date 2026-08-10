import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Brew & Bean | Specialty Coffee & Fresh Moments",
  description:
    "Brew & Bean is a modern specialty coffee café serving carefully crafted coffee, fresh food and memorable moments.",
  keywords: [
    "Brew & Bean",
    "coffee shop",
    "specialty coffee",
    "café",
    "fresh coffee",
  ],
  openGraph: {
    title: "Brew & Bean | Specialty Coffee & Fresh Moments",
    description:
      "Crafted coffee, fresh food and a space designed for slowing down.",
    type: "website",
    siteName: "Brew & Bean",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
