// app/layout.tsx
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Anshu Memorial Academy – CBSE English Medium School, Vaishali Bihar",
    template: "%s | Anshu Memorial Academy",
  },
  description:
    "Anshu Memorial Academy – A premier English medium school in Bhatha Dasi, Rajapakar, Vaishali, Bihar offering CBSE pattern education from Play to Class 8th. Run by AnitaBindeshwar Foundation.",
  keywords: [
    "Anshu Memorial Academy", "AMA school", "CBSE school Vaishali Bihar",
    "English medium school Rajapakar", "school Bihar", "admission 2025",
  ],
  authors: [{ name: "Anshu Memorial Academy" }],
  openGraph: {
    title: "Anshu Memorial Academy",
    description: "CBSE Pattern English Medium School, Vaishali Bihar",
    url: "https://anshumemorial.in",
    siteName: "Anshu Memorial Academy",
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  manifest: "/manifest.json",
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#081629",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google Fonts — MUST be a <link> in <head>, not @import in CSS.
            @import inside CSS files blocks rendering and breaks Tailwind v4's
            CSS parse order (all @import must precede other rules). */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400&family=Nunito:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
