import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import Navbar from "./components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "REX",
  description: "Realty Exchange Token",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-[#071b31] text-white antialiased`}>
        <Navbar />

        {children}

        <footer className="border-t border-slate-800 bg-[#071b31] px-6 py-20 text-white">
          <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-4">
            <div>
              <a href="/">
                <Image src="/logo.png" alt="REX Logo" width={120} height={40} />
              </a>

              <p className="mt-6 max-w-xs leading-8 text-slate-400">
                Realty Exchange Token FZCO is a VARA-regulated platform enabling
                collective real estate investment across the UAE.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">
                Platform
              </h3>
              <div className="mt-6 flex flex-col gap-4 text-slate-300">
                <a href="/how-it-works">How It Works</a>
                <a href="/available-properties">Properties</a>
                <a href="/tokenization">Tokenization</a>
                <a href="/developers">Developers</a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">
                Company
              </h3>
              <div className="mt-6 flex flex-col gap-4 text-slate-300">
                <a href="/why-choose-rex">Why REX</a>
                <a href="#">Regulatory</a>
                <a href="#">Media Kit</a>
                <a href="#">Careers</a>
                <a href="#">Contact</a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">
                Legal
              </h3>
              <div className="mt-6 flex flex-col gap-4 text-slate-300">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Risk Disclaimer</a>
                <a href="#">AML Policy</a>
                <a href="#">Cookie Policy</a>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-6 border-t border-slate-800 pt-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
            <p>© 2025 Realty Exchange Token FZCO. All rights reserved.</p>

            <div className="rounded-full border border-[#e8a746] px-5 py-2 font-bold text-[#e8a746]">
              VARA Licensed Platform
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}