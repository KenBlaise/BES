import { PublicShell } from "@/components/public/PublicShell";
import { BlazeProvider } from "@/lib/store/BlazeProvider";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://blazeeyewearstudio.com"),
  title: "Blaze Eyewear Studio — Ignite Your Style",
  description:
    "Independent eyewear studio in Snellville, GA. Premium frames, personal styling, and a modern optical experience.",
  openGraph: {
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Blaze Eyewear Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${fraunces.variable} font-sans antialiased`}>
        <BlazeProvider>
          <PublicShell>{children}</PublicShell>
        </BlazeProvider>
        <Analytics />
      </body>
    </html>
  );
}
