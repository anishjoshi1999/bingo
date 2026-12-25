"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowRight, Check, Printer, Sparkles, Ticket } from "lucide-react";

const formats = [
  { type: "90-ball", title: "90-ball bingo", range: "Numbers 1–90", description: "The classic format with three rows and nine columns. A favourite for community halls, fundraisers and family nights.", tag: "Classic favourite", color: "coral", details: ["3 rows × 9 columns", "15 numbers per ticket", "Great for groups"] },
  { type: "75-ball", title: "75-ball bingo", range: "Numbers 1–75", description: "The familiar five-by-five grid with BINGO columns. Perfect for parties, classrooms and casual game nights.", tag: "Quick to learn", color: "violet", details: ["5 × 5 number grid", "Optional FREE centre", "Easy to print"] },
];

export default function BingoOptionsPage() {
  return (
    <main className="page-shell">
      <Navbar />
      <section className="page-hero">
        <div className="eyebrow"><Sparkles size={15} /> Your cards, your kind of fun</div>
        <p className="page-step">01 <span> / 02 · PICK A FORMAT</span></p>
        <h1 className="page-title">Let&apos;s make some<br /><span>bingo magic.</span></h1>
        <p className="page-lead">Choose the style of bingo you&apos;re playing. We&apos;ll take you through the setup and make a batch of unique, print-ready cards.</p>
        <div className="format-grid">
          {formats.map((format) => (
            <Link key={format.type} href={`/create-ticket/${format.type}`} className={`format-card format-${format.color}`}>
              <div className="format-card-top"><span className="format-icon"><Ticket size={22} /></span><span className="format-tag">{format.tag}</span></div>
              <p className="format-range">{format.range}</p>
              <h2>{format.title}</h2>
              <p className="format-description">{format.description}</p>
              <ul>{format.details.map((detail) => <li key={detail}><Check size={15} /> {detail}</li>)}</ul>
              <span className="format-action">Choose this format <ArrowRight size={17} /></span>
            </Link>
          ))}
        </div>
        <div className="helper-strip"><Printer size={19} /><p><strong>Ready for the real world.</strong> Generate as many unique cards as you need, then download them together as a PDF.</p></div>
      </section>
      <footer className="site-footer"><span>BingoZone</span> · Made for moments that matter.</footer>
    </main>
  );
}
