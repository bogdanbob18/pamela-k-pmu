import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider } from "@/hooks/useLanguage";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pamela K - PMU Artist | Premium Permanent Makeup in Alicante",
  description: "Professional permanent makeup services in Alicante. Expert microblading, lip blush, and eyeliner. Natural results that last for years. 500+ satisfied clients.",
  keywords: ["microblading", "permanent makeup", "lip blush", "eyeliner", "PMU", "Alicante", "Spain", "beauty", "eyebrows"],
  authors: [{ name: "Pamela K" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Pamela K - PMU Artist | Premium Permanent Makeup",
    description: "Professional permanent makeup services in Alicante. Expert microblading, lip blush, and eyeliner.",
    url: "https://pamelak-pmu.com",
    siteName: "Pamela K PMU",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pamela K - PMU Artist",
    description: "Premium Permanent Makeup in Alicante",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-white text-[#2C3E50] font-sans`}
      >
        <LanguageProvider>
          {children}
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
