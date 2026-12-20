import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FloatingHearts from "@/components/FloatingHearts";
import MobileBottomNav from "@/components/MobileBottomNav";
import Link from "next/link";

export const metadata: Metadata = {
  title: "MIMI POP 💖 Cute Wallpapers for Girls — Hello Kitty, Cartoon Barbie, Lip Gloss & Cute Animals",
  description: "120+ cute pink wallpapers for girls: Hello Kitty, cartoon Barbie, lip gloss, cute cats, pandas, puppies, frogs, hamsters, bears, ducklings & more! Save favorites, download & create your own — perfect on phone!",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "MIMI POP", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#ec4899",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#fff5f8] text-pink-950 antialiased min-h-screen relative">
        <FloatingHearts />
        <div className="relative z-10">
          <Navbar />
          <main className="pb-24 md:pb-0">{children}</main>
          <footer className="mt-16 border-t-2 border-pink-100 bg-white/70 backdrop-blur pb-24 md:pb-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 text-center">
              <p className="font-display font-extrabold text-2xl text-pink-600">🎀 MIMI POP Wallpapers 💖</p>
              <p className="text-sm text-pink-500 font-semibold mt-2">Made with love for cute girls everywhere — Hello Kitty, cartoon Barbie, lip gloss, cute cats, pandas, puppies & more!</p>
              <div className="flex flex-wrap justify-center gap-2 mt-5">
                {["Hello Kitty", "Barbie", "Lip Gloss", "Cute Cats", "Cute Pandas", "Cute Puppies", "Cute Frogs", "Cute Hamsters", "Cute Bears", "Cute Ducklings", "Strawberry", "Bunny Love", "Pastel Dreams"].map((c) => (
                  <Link key={c} href={`/?category=${encodeURIComponent(c)}`} className="px-3 py-1.5 rounded-full bg-pink-50 border border-pink-200 text-xs font-bold text-pink-600 hover:bg-pink-500 hover:text-white transition">{c}</Link>
                ))}
              </div>
              <p className="text-xs text-pink-400 font-semibold mt-5 md:hidden">📱 Tip: Tap the pink + button below to create your own wallpaper!</p>
              <p className="text-xs text-pink-300 font-semibold mt-4">© 2026 MIMI POP — Stay cute, stay sparkly ✨</p>
            </div>
          </footer>
          <MobileBottomNav />
        </div>
      </body>
    </html>
  );
}
