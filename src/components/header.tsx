"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-white/10 bg-[#080b12]/95 shadow-lg shadow-black/10 backdrop-blur-xl"
          : "border-transparent bg-[#080b12]/65 backdrop-blur-md"
      }`}
    >
      <div className="container-shell flex h-[76px] items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="SanAİ360 ana sayfa"
          className="inline-flex shrink-0 items-center gap-2"
          onClick={closeMenu}
        >
          <span className="relative grid size-9 place-items-center border border-cyan-300/40 bg-cyan-300/10">
            <span className="absolute inset-[5px] border border-cyan-300/30" />
            <span className="font-display text-[0.7rem] font-extrabold tracking-tight text-cyan-200">
              360
            </span>
          </span>
          <span className="font-display text-[1.17rem] font-bold tracking-[-0.055em] text-white">
            SanAİ<span className="text-cyan-300">360</span>
          </span>
        </Link>

        <nav aria-label="Ana navigasyon" className="hidden items-center gap-6 xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={closeMenu}
              className={`whitespace-nowrap text-[0.78rem] transition-colors hover:text-cyan-200 ${
                pathname === item.href ? "text-cyan-200" : "text-slate-300"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 xl:block">
          <Link href="/nasil-calisir" onClick={closeMenu} className="button-primary !min-h-10 !px-4 !text-xs">
            Uygulamayı Keşfet <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center border border-white/10 text-white xl:hidden"
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobil navigasyon"
          className="border-t border-white/10 bg-[#080b12] px-6 pb-6 pt-3 xl:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={closeMenu}
                className={`border-b border-white/[0.07] py-3.5 text-sm ${
                  pathname === item.href ? "text-cyan-200" : "text-slate-200"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/nasil-calisir" onClick={closeMenu} className="button-primary mt-5">
              Uygulamayı Keşfet <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
