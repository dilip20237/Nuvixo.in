import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NUVIXO | Content That Commands Attention",
  description:
    "We create high-impact videos, digital marketing strategies, and content that help brands grow faster in the digital world. Professional video editing, content creation, and growth strategies.",
  keywords: [
    "Digital Agency",
    "Video Editing",
    "Content Creation",
    "Digital Marketing",
    "Nuvixo",
    "Social Media Growth",
    "Reels Editing",
    "YouTube Editing",
    "Marketing Strategy",
  ],
  authors: [{ name: "NUVIXO Team" }],
  robots: "index, follow",
  openGraph: {
    title: "NUVIXO | Content That Commands Attention",
    description: "We create high-impact videos, digital marketing strategies, and content that help brands grow.",
    url: "https://nuvixo.in",
    siteName: "NUVIXO",
    images: [
      {
        url: "/og-image.jpg", // Create this image in public/og-image.jpg (1200x630px)
        width: 1200,
        height: 630,
        alt: "NUVIXO Banner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NUVIXO | Content That Commands Attention",
    description: "High-impact videos, digital marketing strategies, and content creation.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-[#0F0F0F] text-white font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
