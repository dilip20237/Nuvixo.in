import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NUVIXO | AI Marketing Platform & Agency",
  description:
    "We create high-impact videos, digital marketing strategies, and AI-powered content tools that help brands grow faster in the digital world. Professional video editing, content creation, and growth strategies.",
  keywords: [
    "Digital Agency",
    "Video Editing",
    "Content Creation",
    "Digital Marketing",
    "Nuvixo",
    "AI Marketing SaaS",
    "Social Media Growth",
    "Reels Editing",
    "YouTube Editing",
    "Marketing Strategy",
  ],
  authors: [{ name: "NUVIXO Team" }],
  robots: "index, follow",
  openGraph: {
    title: "NUVIXO | AI Marketing Platform & Agency",
    description: "High-impact videos, digital marketing strategies, and AI content creation suite.",
    url: "https://nuvixo.in",
    siteName: "NUVIXO",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NUVIXO | AI Marketing Platform & Agency",
    description: "High-impact videos, digital marketing strategies, and content creation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col bg-[#0F0F0F] text-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
