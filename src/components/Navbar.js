"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, ArrowUpRight, Ticket, PlayCircle } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link href="/" onClick={closeMenu} className="brand" aria-label="BingoZone home">
          <span className="brand-mark"><Sparkles size={20} /></span>
          <span>Bingo<span className="brand-accent">Zone</span><small>.online</small></span>
        </Link>
        <div className="desktop-nav">
          <Link href="/create-ticket"><Ticket size={16} /> Create cards</Link>
          <Link href="/play-bingo"><PlayCircle size={16} /> Host a game</Link>
          <Link href="/play-bingo" className="nav-cta">Let&apos;s play <ArrowUpRight size={16} /></Link>
        </div>
        <button type="button" onClick={() => setIsOpen((open) => !open)} className="mobile-menu-button" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="mobile-navigation">
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      {isOpen && (
        <div id="mobile-navigation" className="mobile-nav">
          <Link href="/create-ticket" onClick={closeMenu}><Ticket size={17} /> Create bingo cards</Link>
          <Link href="/play-bingo" onClick={closeMenu}><PlayCircle size={17} /> Host a game</Link>
          <Link href="/" onClick={closeMenu}>Back to home</Link>
        </div>
      )}
    </header>
  );
}
