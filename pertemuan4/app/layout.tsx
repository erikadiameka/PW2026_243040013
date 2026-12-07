import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/app/components/navbar";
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
  title: "Dapur Jelajah | Katalog Kuliner",
  description: "Kelola menu kuliner rumahan dan temukan inspirasi resep.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#faf8f3] text-stone-900">
        <Suspense
          fallback={
            <header
              aria-hidden="true"
              className="min-h-14 border-b border-stone-200 bg-white"
            />
          }
        >
          <Navbar />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
