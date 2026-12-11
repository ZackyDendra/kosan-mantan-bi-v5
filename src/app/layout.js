import { Plus_Jakarta_Sans, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Kosan Mantan Kopi • Editorial BI Suite",
  description:
    "Dashboard Business Intelligence Vintage-Modern untuk Analisis Kinerja Penjualan & Pola Transaksi Kosan Mantan Kopi (Q1 2026)",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${cormorant.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans antialiased bg-parchment-50 text-obsidian-950 selection:bg-brass-400/30">
        {children}
      </body>
    </html>
  );
}
