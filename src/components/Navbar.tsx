"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Camera, Heart, PlusCircle, LayoutGrid, FolderHeart, User, LogOut, Sparkles, Menu, X } from "lucide-react";

type UserInfo = { id: number; name: string; email: string; avatarEmoji: string } | null;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserInfo>(null);
  const [open, setOpen] = useState(false);

  async function load() {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      setUser(data.user);
    } catch {}
  }
  useEffect(() => { load(); }, [pathname]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  }

  const links = [
    { href: "/", label: "Gallery", icon: LayoutGrid },
    { href: "/favorites", label: "Favorites", icon: Heart },
    { href: "/my-collection", label: "My Collection", icon: FolderHeart },
    { href: "/create", label: "Create", icon: PlusCircle },
    { href: "/studio", label: "Photos", icon: Camera },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/85 border-b-2 border-pink-100 shadow-[0_4px_30px_rgba(236,72,153,0.12)]" style={{ paddingTop: "env(safe-area-inset-top)" }}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-[60px] sm:h-[68px] flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2 shrink-0 group min-h-[44px]">
          <span className="relative grid place-items-center w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-pink-400 to-rose-500 text-white text-xl sm:text-2xl shadow-lg shadow-pink-300 animate-wiggle group-hover:scale-110 transition">🎀</span>
          <span className="leading-none">
            <span className="font-display font-extrabold text-[19px] sm:text-[22px] tracking-tight text-pink-600 block">MIMI <span className="text-rose-500">POP</span></span>
            <span className="text-[9px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-pink-400">Wallpapers 💖</span>
          </span>
          <Sparkles className="w-4 h-4 text-pink-400 animate-sparkle hidden sm:block" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 bg-pink-50 border border-pink-100 rounded-full p-1.5">
          {links.map((l) => {
            const active = pathname === l.href;
            const Icon = l.icon;
            return (
              <Link key={l.href} href={l.href} className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition ${active ? "bg-white text-pink-600 shadow-md shadow-pink-200 scale-[1.03]" : "text-pink-500 hover:text-pink-700 hover:bg-white/70"}`}>
                <Icon className="w-4 h-4" /> {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {user ? (
            <>
              <Link href="/my-collection" className="hidden sm:flex items-center gap-2 bg-pink-50 hover:bg-pink-100 border border-pink-200 rounded-full pl-1.5 pr-3 py-1.5 transition min-h-[44px]">
                <span className="w-8 h-8 grid place-items-center rounded-full bg-white text-lg shadow-sm">{user.avatarEmoji}</span>
                <span className="text-sm font-bold text-pink-700 max-w-[110px] truncate">{user.name}</span>
              </Link>
              <button onClick={logout} className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-bold shadow-lg shadow-pink-300 hover:scale-105 active:scale-95 transition min-h-[44px]">
                <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Sign out</span>
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="px-3 sm:px-4 py-2.5 rounded-full text-sm font-bold text-pink-600 hover:bg-pink-50 transition flex items-center gap-1.5 min-h-[44px]"><User className="w-4 h-4" /> <span className="hidden xs:inline sm:inline">Sign in</span></Link>
              <Link href="/register" className="px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-bold shadow-lg shadow-pink-300 hover:scale-105 active:scale-95 transition animate-bounce-soft min-h-[44px] flex items-center">Join Free 💖</Link>
            </>
          )}
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="lg:hidden w-11 h-11 grid place-items-center rounded-full bg-pink-50 text-pink-600 border border-pink-100 active:scale-90 transition">{open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-pink-100 bg-white/95 px-4 py-3 flex flex-col gap-1.5 animate-pop">
          {links.map((l) => {
            const Icon = l.icon;
            return (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`flex items-center gap-2 px-4 py-3.5 rounded-2xl font-bold min-h-[48px] ${pathname === l.href ? "bg-pink-500 text-white" : "text-pink-600 bg-pink-50"}`}>
                <Icon className="w-5 h-5" /> {l.label}
              </Link>
            );
          })}
          {!user && (
            <div className="flex gap-2 mt-2">
              <Link href="/login" onClick={() => setOpen(false)} className="flex-1 text-center py-3.5 rounded-2xl bg-pink-50 text-pink-600 font-bold border border-pink-200 min-h-[48px] flex items-center justify-center">Sign in</Link>
              <Link href="/register" onClick={() => setOpen(false)} className="flex-1 text-center py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold min-h-[48px] flex items-center justify-center">Join Free</Link>
            </div>
          )}
          <p className="text-center text-xs font-bold text-pink-400 mt-2">📱 MIMI POP works best on phone — add to Home Screen!</p>
        </nav>
      )}
    </header>
  );
}
