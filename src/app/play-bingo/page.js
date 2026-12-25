"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowRight, Headphones, PartyPopper, Play, Sparkles, Users, Volume2 } from "lucide-react";

const games = [
  { type: "90-ball", title: "90-ball bingo", subtitle: "The big-room classic", description: "Call numbers from 1 to 90, keep track of every draw and let the room decide who gets to shout house!", color: "coral", sample: ["12", "38", "54", "67", "82"], features: ["90 numbers to draw", "Live called-number board", "Check a ticket code"] },
  { type: "75-ball", title: "75-ball bingo", subtitle: "The party favourite", description: "A lively B-I-N-G-O session with a familiar five-by-five board. Great for a quick game with friends.", color: "violet", sample: ["B", "I", "N", "G", "O"], features: ["75 numbers to draw", "B-I-N-G-O columns", "Check a ticket code"] },
];

export default function PlayBingoOptionsPage() {
  return (
    <main className="page-shell">
      <Navbar />
      <section className="page-hero">
        <div className="eyebrow"><PartyPopper size={15} /> The caller&apos;s corner</div>
        <p className="page-step">01 <span> / 02 · CHOOSE YOUR GAME</span></p>
        <h1 className="page-title">You bring the people.<br /><span>We&apos;ll bring the numbers.</span></h1>
        <p className="page-lead">Pick a bingo style to open your caller board. Draw numbers one at a time, see what&apos;s already been called and keep the whole room in sync.</p>
        <div className="format-grid">
          {games.map((game) => (
            <Link key={game.type} href={`/play-bingo/${game.type}`} className={`format-card game-format-card format-${game.color}`}>
              <div className="format-card-top"><span className="format-icon"><Play size={22} fill="currentColor" /></span><span className="format-tag">{game.subtitle}</span></div>
              <div className="game-sample">{game.sample.map((item, index) => <span key={item + index}>{item}</span>)}</div>
              <h2>{game.title}</h2>
              <p className="format-description">{game.description}</p>
              <ul>{game.features.map((feature) => <li key={feature}><Sparkles size={15} /> {feature}</li>)}</ul>
              <span className="format-action">Open caller board <ArrowRight size={17} /></span>
            </Link>
          ))}
        </div>
        <div className="helper-strip"><Volume2 size={19} /><p><strong>Make it a proper game night.</strong> Turn on the sound, connect your screen to a TV and let everyone follow along.</p></div>
      </section>
      <footer className="site-footer"><span>BingoZone</span> · Made for moments that matter.</footer>
    </main>
  );
}
