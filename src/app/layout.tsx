import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#020617",
};

export const metadata: Metadata = {
  title: "AI Photography Coach — Your Personal Director of Photography",
  description:
    "Get real-time photographic guidance powered by AI, directly in your mobile browser. Zero downloads. Instant pro-quality compositions.",
  keywords: [
    "AI photography",
    "camera coach",
    "photo composition",
    "real-time guidance",
    "mobile photography",
    "AI camera",
  ],
  authors: [{ name: "AI Photo Coach" }],
  openGraph: {
    title: "AI Photography Coach — Your Personal Director of Photography",
    description:
      "Your personal AI Director of Photography. Real-time guidance, zero installation.",
    type: "website",
    url: "https://camsai.com", // Replace with your actual domain when ready
    siteName: "AI Photo Coach",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "AI Photo Coach Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Photography Coach",
    description: "Your personal AI Director of Photography.",
    images: ["/logo.png"],
    creator: "@AiPhotoCoach", // Replace with your actual handle
  },
  icons: {
    icon: "/icon.png",
    apple: "/logo.png", // Or a specific apple-touch-icon.png
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
