import type { Metadata } from "next";
import { Inter, Saira } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const saira = Saira({
  variable: "--font-saira",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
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
