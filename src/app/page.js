import Link from "next/link";
import { ArrowRight, Sparkles, Ticket, Users, Download, PartyPopper, Star, CirclePlay } from "lucide-react";
import Navbar from "@/components/Navbar";

const features = [
  { icon: Ticket, title: "Make it yours", description: "Create custom 75-ball or 90-ball cards for birthdays, classrooms, family nights and everything in between." },
  { icon: Users, title: "Bring everyone in", description: "Host a live-friendly game, draw numbers and keep the whole room on the same page." },
  { icon: Download, title: "Ready to print", description: "Generate a batch of unique cards and download a clean PDF for your next get-together." },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />
      <section className="hero-shell relative">
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 sm:px-10 lg:grid-cols-[1.05fr_.95fr] lg:px-12 lg:pb-32 lg:pt-24">
          <div className="relative z-10">
            <div className="eyebrow"><Sparkles size={15} /> A little more joy in every game</div>
            <h1 className="hero-title mt-7 max-w-3xl">Good times.<br /><span>Great numbers.</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
              Your next game night starts here. Make beautiful bingo cards, call the numbers and turn any get-together into a moment worth remembering.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/create-ticket" className="primary-cta">Create bingo cards <ArrowRight size={18} /></Link>
              <Link href="/play-bingo" className="secondary-cta"><CirclePlay size={18} /> Host a game</Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-500">
              <span className="inline-flex items-center gap-2"><span className="trust-dot" /> Free to use</span>
              <span className="inline-flex items-center gap-2"><span className="trust-dot" /> 75-ball & 90-ball</span>
              <span className="inline-flex items-center gap-2"><span className="trust-dot" /> Print-ready PDFs</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[510px]">
            <div className="game-preview">
              <div className="flex items-center justify-between">
                <div><p className="text-xs font-bold uppercase tracking-[.2em] text-indigo-500">Tonight&apos;s little adventure</p><h2 className="mt-1 text-xl font-extrabold text-slate-900">Bingo night!</h2></div>
                <span className="live-pill"><span /> READY TO PLAY</span>
              </div>
              <div className="preview-balls mt-7" aria-label="Decorative bingo balls"><span className="ball ball-b">B</span><span className="ball ball-i">I</span><span className="ball ball-n">N</span><span className="ball ball-g">G</span><span className="ball ball-o">O</span></div>
              <div className="preview-grid mt-6">
                {["7","18","FREE","49","63","12","26","38","52","71","3","21","FREE","57","68","14","29","44","60","73","9","17","35","48","66"].map((n,i)=><div key={i} className={n==="FREE"?"preview-cell free-cell":i===7||i===18?"preview-cell marked-cell":"preview-cell"}>{n}</div>)}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-sm font-semibold text-slate-500">A little luck looks good on you.</span><span className="text-xl">✨</span></div>
            </div>
            <div className="float-note note-top"><PartyPopper size={18} /><span>Make memories<br /><strong>one number at a time</strong></span></div>
            <div className="float-note note-bottom"><Star size={17} fill="currentColor" /><span><strong>Made for good times</strong><br />Gather your favourite people</span></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-kicker">THE FUN STARTS HERE</p>
          <h2 className="section-title mt-3">Everything you need for<br className="hidden sm:block" /> a brilliant bingo night.</h2>
          <p className="mt-4 leading-7 text-slate-500">Less setup, more cheering. Pick your way to play and let the good times roll.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {features.map(({icon:Icon,title,description},i)=><article key={title} className="feature-card">
            <div className={`feature-icon feature-icon-${i}`}><Icon size={23} /></div>
            <h3 className="mt-6 text-xl font-extrabold tracking-tight text-slate-900">{title}</h3>
            <p className="mt-3 leading-7 text-slate-500">{description}</p>
          </article>)}
        </div>
      </section>

      <section className="mx-6 mb-20 overflow-hidden rounded-[2rem] bg-indigo-950 px-6 py-14 text-center text-white sm:mx-10 sm:px-10 lg:mx-auto lg:max-w-7xl lg:py-16">
        <div className="mx-auto max-w-2xl"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10"><Sparkles size={22} /></div>
          <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">Ready to shout BINGO?</h2>
          <p className="mt-4 leading-7 text-indigo-200">Pick a format, invite your people and make tonight a good one.</p>
          <Link href="/play-bingo" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-indigo-950 transition hover:-translate-y-0.5 hover:bg-indigo-50">Let’s play <ArrowRight size={18} /></Link>
        </div>
      </section>
      <footer className="border-t border-slate-200 px-6 py-8 text-center text-sm text-slate-500"><span className="font-extrabold text-slate-800">BingoZone</span> <span className="mx-2">·</span> Made for moments that matter. <span className="ml-1">© {new Date().getFullYear()}</span></footer>
    </main>
  );
}
