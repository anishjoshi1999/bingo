"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);
  const links = [
    { href: "/create-ticket", label: "Create cards" },
    { href: "/play-bingo", label: "Host a game" },
  ];

  return (
    <header className="relative z-30 border-b border-white/70 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12" aria-label="Main navigation">
        <Link href="/" onClick={closeMenu} className="group inline-flex items-center gap-3" aria-label="BingoZone home">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200 transition group-hover:-rotate-6"><Sparkles size={20} /></span>
          <span className="text-xl font-black tracking-tight text-slate-900">Bingo<span className="text-indigo-600">Zone</span><span className="ml-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">.online</span></span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/create-ticket" className="text-sm font-bold text-slate-600 transition hover:text-indigo-600">Create cards</Link>
          <Link href="/play-bingo" className="text-sm font-bold text-slate-600 transition hover:text-indigo-600">Host a game</Link>
          <Link href="/create-ticket" className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-extrabold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700">Get started <ArrowUpRight size={16} /></Link>
        </div>

        <button type="button" onClick={() => setIsOpen((open) => !open)} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-50 md:hidden" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="mobile-navigation">
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      {isOpen && <div id="mobile-navigation" className="border-t border-slate-100 bg-white px-6 py-4 shadow-lg md:hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-1">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={closeMenu} className="rounded-xl px-4 py-3 font-bold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700">{link.label}</Link>)}
        </div>
      </div>}
    </header>
  );
}
