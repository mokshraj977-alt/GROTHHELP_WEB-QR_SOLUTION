import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { BRAND_NAME, BRAND_TAGLINE, BRAND_TITLE } from "@/src/lib/brand";
import { siteOrigin } from "@/src/lib/metadata";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  title: {
    default: BRAND_TITLE,
    template: "%s",
  },
  description: `${BRAND_TAGLINE} Websites, digital QR menus, and practical online tools for local businesses in Bilaspur, Chhattisgarh.`,
  applicationName: BRAND_NAME,
  openGraph: {
    title: BRAND_TITLE,
    description:
      "Websites, digital QR menus, and practical online tools for restaurants and small businesses in Bilaspur, Chhattisgarh.",
    type: "website",
    locale: "en_IN",
    siteName: BRAND_TITLE,
  },
  twitter: {
    card: "summary",
    title: BRAND_TITLE,
    description:
      "Websites, digital QR menus, and practical online tools for restaurants and small businesses in Bilaspur, Chhattisgarh.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className={geistSans.variable}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
