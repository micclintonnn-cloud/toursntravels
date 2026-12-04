import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SiteConfigProvider } from "@/components/SiteConfigContext";
import { getSiteConfig } from "@/config/site";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const initialConfig = getSiteConfig();

export const metadata: Metadata = {
  title: {
    default: `${initialConfig.brandName} | ${initialConfig.tagline}`,
    template: `%s | ${initialConfig.brandName}`,
  },
  description: initialConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = getSiteConfig();

  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-ivory-100 text-charcoal-900 antialiased">
        <SiteConfigProvider config={config}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SiteConfigProvider>
      </body>
    </html>
  );
}
