import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Fonts are stored in the project (src/app/fonts) instead of being downloaded from
// Google Fonts during every build, which made Vercel builds fail when that download failed.
const inter = localFont({
  variable: "--font-inter",
  src: [{ path: "./fonts/Inter-Variable.woff2", weight: "100 900", style: "normal" }],
  display: "swap",
});
const saira = localFont({
  variable: "--font-saira",
  src: [
    { path: "./fonts/Saira-Variable.woff2", weight: "500 900", style: "normal" },
    { path: "./fonts/Saira-Italic-Variable.woff2", weight: "500 900", style: "italic" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Motoryn | Used & Premium Cars and Bikes",
  description:
    "Motoryn: find your perfect drive and discover your perfect ride. Browse quality pre-owned cars, bikes, and premium luxury vehicles.",
  icons: { icon: "/motoryn-logo-transparent.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${saira.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
