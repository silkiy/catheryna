import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond, Playfair_Display, Caveat } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Happy Birthday, Catheryna ❤️",
  description: "Website ucapan ulang tahun khusus Catheryna. 13 Desember 2026.",
  openGraph: {
    title: "Happy Birthday, Catheryna ❤️",
    description: "Website ucapan ulang tahun khusus Catheryna. 13 Desember 2026.",
    siteName: "Catheryna Birthday",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Happy Birthday, Catheryna ❤️",
    description: "Website ucapan ulang tahun khusus Catheryna. 13 Desember 2026.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${sans.variable} ${cormorant.variable} ${playfair.variable} ${caveat.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-pink-roses text-rose-ink selection:bg-[#A45C68] selection:text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
