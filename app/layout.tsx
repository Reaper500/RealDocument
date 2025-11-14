import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Buy Legal EU Driver's License Online – No Exam | EuroFastLicense",
  description:
    "Get a fully registered EU driving license without tests. Fast, secure, GDPR-compliant. Delivered in 5-7 days via DHL Express.",
  keywords: [
    "EU driver license",
    "buy driver license",
    "no exam license",
    "EU driving license",
    "fast driver license",
  ],
  authors: [{ name: "EuroFastLicense" }],
  openGraph: {
    title: "Buy Legal EU Driver's License Online – No Exam",
    description:
      "Get a fully registered EU driving license without tests. Fast, secure, GDPR-compliant.",
    url: "https://eurofastlicense.eu",
    siteName: "EuroFastLicense",
    locale: "en_EU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buy Legal EU Driver's License Online – No Exam",
    description:
      "Get a fully registered EU driving license without tests. Fast, secure, GDPR-compliant.",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        {/* Tracking Pixel */}
        <img src="/api/track" className="hidden" alt="" />
      </body>
    </html>
  );
}

