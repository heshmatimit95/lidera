import type { Metadata, Viewport } from "next";
import "./globals.css";
import RegisterSW from "./components/RegisterSW";
import Analytics from "./components/Analytics";

export const metadata: Metadata = {
  title: "lidera",
description: "اتوماسیون هوشمند تورلیدرها و مدیریت فیش‌های واریزی",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/logo-192.png", sizes: "192x192", type: "image/png" },
      { url: "/logo-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/logo-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#f97316",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <RegisterSW />
        <Analytics />
        {children}
      </body>
    </html>
  );
}