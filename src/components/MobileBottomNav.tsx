"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Camera, FolderHeart, Heart, LayoutGrid, Plus, User } from "lucide-react";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me").then((r) => r.json()).then((d) => setSignedIn(!!d.user)).catch(() => {});
  }, [pathname]);

  const items = [
    { href: "/", label: "Home", icon: LayoutGrid, active: pathname === "/" },
    { href: "/favorites", label: "Faves", icon: Heart, active: pathname === "/favorites" },
    { href: "/create", label: "Create", icon: Plus, active: pathname === "/create", center: true },
    { href: "/studio", label: "Photos", icon: Camera, active: pathname.startsWith("/studio") || pathname.startsWith("/photo/") },
    signedIn
      ? { href: "/my-collection", label: "Mine", icon: FolderHeart, active: pathname === "/my-collection" }
      : { href: "/login", label: "Sign in", icon: User, active: pathname === "/login" || pathname === "/register" },
  ];

  return (
    <nav aria-label="Main" className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-1 pointer-events-none">
      <div className="pointer-events-auto bg-white/90 backdrop-blur-xl border-2 border-pink-100 shadow-[0_-6px_30px_rgba(236,72,153,0.18)] rounded-[28px] px-2 py-2 flex items-end justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          if (item.center) {
            return (
              <Link key={item.href} href={item.href} aria-current={item.active ? "page" : undefined} className="flex flex-col items-center -mt-6 shrink-0">
                <span className="w-14 h-14 grid place-items-center rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-xl shadow-pink-400 border-4 border-white active:scale-90 transition animate-bounce-soft">
                  <Icon className="w-7 h-7" strokeWidth={3} />
                </span>
                <span className="text-[10px] font-extrabold text-pink-600 mt-1">{item.label}</span>
              </Link>
            );
          }
          return (
            <Link key={item.href} href={item.href} aria-current={item.active ? "page" : undefined} className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl min-w-[56px] min-h-[48px] transition active:scale-90 ${item.active ? "text-pink-600" : "text-pink-400"}`}>
              <Icon className={`w-6 h-6 ${item.active ? "fill-pink-100" : ""}`} />
              <span className="text-[10px] font-extrabold">{item.label}</span>
              {item.active && <span className="w-1.5 h-1.5 rounded-full bg-pink-500 -mt-0.5" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
