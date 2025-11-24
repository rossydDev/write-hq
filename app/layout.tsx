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
  title: "WriterDuet HQ",
  description: "Editor de roteiros de quadrinhos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className="h-full">
      <body
        className={`
          h-full 
          min-h-screen 
          bg-gray-900 
          text-white 
          ${geistSans.variable} 
          ${geistMono.variable}
        `}
      >
        {children}
      </body>
    </html>
  );
}
