import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Import your components
import FramerBadge from "@/components/FramerBadge";
import Header from "@/components/Header"; 
// 1. Import your SmoothScroll wrapper
import SmoothScroll from "@/components/SmoothScroll"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FRQNCY Studio",
  description: "Live from New York",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* THE FIX: Add suppressHydrationWarning right here! */}
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#E5E6E4]`}
      >
        {/* 2. Wrap EVERYTHING inside the body with your SmoothScroll component */}
        <SmoothScroll>
          
          {/* 1. Global Header */}
          <Header />

          {/* 2. Page Content */}
          {children}
          
          {/* 3. Global Badge */}
          <FramerBadge />
          
        </SmoothScroll>
      </body>
    </html>
  );
}