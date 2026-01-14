import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kimura-web.vercel.app"),
  title: {
    default: "Kimura Sushi | Modern Japanese Dining",
    template: "%s | Kimura Sushi"
  },
  description: "Experience the finest sushi and authentic Japanese cuisine in a modern minimalist setting. Located in Chicago.",
  keywords: ["Sushi", "Japanese Food", "Fine Dining", "Chicago Sushi", "Omakase", "Ramen", "Sashimi"],
  authors: [{ name: "Kimura Sushi" }],
  creator: "Kimura Sushi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kimura-web.vercel.app",
    title: "Kimura Sushi | Modern Japanese Dining",
    description: "Experience the finest sushi and authentic Japanese cuisine in a modern minimalist setting. Reserve your table today.",
    siteName: "Kimura Sushi",
    images: [
      {
        url: "/hero-sushi.png",
        width: 1200,
        height: 630,
        alt: "Kimura Sushi Signature Dish",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kimura Sushi | Modern Japanese Dining",
    description: "Experience the finest sushi and authentic Japanese cuisine in a modern minimalist setting.",
    images: ["/hero-sushi.png"],
    creator: "@kimurasushi",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
        <Analytics />
      </body>
    </html>
  );
}

