import type { Metadata } from "next";
import { Cormorant_Garamond, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/lenis-provider";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "600"],
  style: ["normal", "italic"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Hartwell Motor Group | Prestige Used Cars Chesterfield, Derbyshire",
  description: "Hartwell Motor Group — prestige and performance used car specialists in Chesterfield, Derbyshire. BMWs, Audis, Porsches, Mercedes and more. Finance available. Part exchange welcome.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${syne.variable} ${jetbrains.variable} h-full antialiased selection:bg-hw-gold/30 selection:text-hw-cream`}
    >
      <body className="min-h-full flex flex-col bg-hw-void text-hw-silver font-syne">
        <LenisProvider>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}

