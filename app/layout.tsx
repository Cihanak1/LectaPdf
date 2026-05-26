import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import "@uploadthing/react/styles.css";
import Providers from "@/components/providers";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LectaPdf — Modern PDF Kütüphanesi",
  description: "Modern scrapbook estetiğine sahip full-stack PDF platformu. Dökümanları kategorilere göre keşfet, görüntüle ve güvenle indir.",
  keywords: "pdf, okuma, kütüphane, ders notları, yazılım notları, lectapdf, scrapbook",
  authors: [{ name: "LectaPdf Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className={`${inter.variable} ${lora.variable} bg-canvas text-ink font-sans min-h-screen flex flex-col relative`}>
        <Providers>
          {/* SCRAPBOOK COLLAGE BACKGROUND SHAPES */}
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />

          {/* GLOBAL HEADER */}
          <Navbar />

          {/* DYNAMIC VIEWPORT CONTENT */}
          <main className="flex-1">
            {children}
          </main>

          {/* GLOBAL FOOTER */}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
