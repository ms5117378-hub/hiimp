import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HIG Companies | Diversified Real Estate Development & Management",
  description: "HIG Companies: Built for Growth, Driven by Results. Premier real estate development specializing in hotel investments, affordable housing, and property management with over 30 years of experience.",
  keywords: [
    "HIG Companies",
    "affordable housing developer",
    "hotel investment group",
    "property management",
    "real estate development",
    "LIHTC",
    "commercial property management",
    "hospitality development"
  ],
  authors: [{ name: "HIG Companies" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "HIG Companies | Diversified Real Estate Development & Management",
    description: "Built for Growth. Driven by Results. Premier real estate development specializing in hotel investments, affordable housing, and property management.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HIG Companies | Built for Growth. Driven by Results.",
    description: "Premier real estate development specializing in hotel investments, affordable housing, and property management.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
