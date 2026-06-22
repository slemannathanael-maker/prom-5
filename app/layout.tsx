import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Crown & Frame | Prom and Graduation Photo Booths",
  description: "Premium photo booth rentals for prom, graduation, homecoming, and school celebrations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-mist text-ink">

        <header className="fixed top-0 left-0 right-0 z-50 bg-mist/95 backdrop-blur-sm border-b border-border">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="font-display text-xl font-bold tracking-[0.08em] text-ink">
              CROWN <span className="text-gold">&amp;</span> FRAME
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/gallery" className="text-xs font-medium tracking-[0.12em] uppercase text-slate hover:text-ink transition-colors">Gallery</Link>
              <Link href="/pricing" className="text-xs font-medium tracking-[0.12em] uppercase text-slate hover:text-ink transition-colors">Pricing</Link>
              <Link href="/contact" className="text-xs font-medium tracking-[0.12em] uppercase text-slate hover:text-ink transition-colors">Contact</Link>
              <Link href="/contact" className="border border-purple text-purple text-xs font-semibold tracking-widest uppercase px-5 py-2 hover:bg-purple hover:text-white transition-colors">
                Book Now
              </Link>
            </nav>
            <Link href="/contact" className="md:hidden border border-purple text-purple text-xs font-semibold tracking-widest uppercase px-4 py-1.5 hover:bg-purple hover:text-white transition-colors">
              Book
            </Link>
          </div>
        </header>

        <main className="flex-1 pt-16">
          {children}
        </main>

        <footer className="bg-ink text-white">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 border-b border-white/10 pb-12">
              <div>
                <p className="font-display text-xl font-bold tracking-[0.08em] mb-3">CROWN <span className="text-gold">&amp;</span> FRAME</p>
                <p className="text-sm text-white/50 leading-relaxed max-w-xs">
                  Photo booth experiences for prom, graduation, homecoming, and every school milestone worth remembering.
                </p>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">Navigate</p>
                <Link href="/gallery" className="block text-sm text-white/60 hover:text-white transition-colors">Gallery</Link>
                <Link href="/pricing" className="block text-sm text-white/60 hover:text-white transition-colors">Pricing</Link>
                <Link href="/contact" className="block text-sm text-white/60 hover:text-white transition-colors">Contact</Link>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">Reach Us</p>
                <a href="tel:+10000000000" className="block text-sm text-white/60 hover:text-white transition-colors">(000) 000-0000</a>
                <a href="mailto:hello@crownandframe.com" className="block text-sm text-white/60 hover:text-white transition-colors">hello@crownandframe.com</a>
                <p className="text-sm text-white/60">[City, State]</p>
              </div>
            </div>
            <p className="text-xs text-white/25">&copy; {new Date().getFullYear()} Crown &amp; Frame. All rights reserved.</p>
          </div>
        </footer>

      </body>
    </html>
  );
}
