import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type React from "react";
import { BackToTop } from "@/components/back-to-top";
import { CursorGlow } from "@/components/cursor-glow";
import { LoadingScreen } from "@/components/loading-screen";
import { Navbar } from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Abhishek G M | Full Stack Developer",
  description:
    "Premium portfolio of Abhishek G M, a full stack developer, AI enthusiast, and software engineer building scalable web and AI-powered applications.",
  keywords: [
    "Abhishek G M",
    "Full Stack Developer",
    "AI Enthusiast",
    "Software Engineer",
    "React",
    "Node.js",
    "Next.js",
    "Portfolio"
  ],
  authors: [{ name: "Abhishek G M" }],
  creator: "Abhishek G M",
  metadataBase: new URL("https://abhishek-gm.vercel.app"),
  openGraph: {
    title: "Abhishek G M | Full Stack Developer",
    description: "Full Stack Developer, AI Enthusiast, and Software Engineer.",
    url: "https://abhishek-gm.vercel.app",
    siteName: "Abhishek G M Portfolio",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek G M | Full Stack Developer",
    description: "Full Stack Developer, AI Enthusiast, and Software Engineer."
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#020617"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <LoadingScreen />
          <ScrollProgress />
          <CursorGlow />
          <Navbar />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
