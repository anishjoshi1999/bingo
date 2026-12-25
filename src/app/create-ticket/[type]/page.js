"use client";
import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { ArrowLeft, Check, Download, Loader2, Plus, Printer, Sparkles, Ticket } from "lucide-react";

export default function GeneratorPage({ params }) {
  const type = params.type === "90-ball" ? "90-ball" : "75-ball";
  const is90 = type === "90-ball";
  const [cardCount, setCardCount] = useState(4);
  const [occasionName, setOccasionName] = useState("");
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);
  const [error, setError] = useState("");
  const [freeSpace, setFreeSpace] = useState(false);

  const handleCreateCards = async () => {
    const count = Number(cardCount);
    if (!Number.isInteger(count) || count < 1 || count > 100) {
      setError("Choose a number of cards between 1 and 100.");
      return;
    }
    setLoading(true);
    setError("");
    setCards([]);
    try {
      const response = await fetch("/api/get-card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ count, type, withFreeSpace: freeSpace }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || "We couldn't create your cards. Please try again.");
      setCards(data.cards || []);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    const container = document.getElementById("bingo-cards-container");
    if (!container || !cards.length) {
      setError("Create your cards first, then download your PDF.");
      return;
    }
    setDownloadLoading(true);
    setError("");
    try {
      const pdf = new jsPDF();
      const cardElements = container.getElementsByClassName("bingo-card");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 10;
      const cellWidth = (pageWidth - margin * 3) / 2;
      const cellHeight = (pageHeight - margin * 5) / 4;

      for (let i = 0; i < cardElements.length; i += 8) {
        if (i > 0) pdf.addPage();
        for (let j = 0; j < 8 && i + j < cardElements.length; j++) {
          const canvas = await html2canvas(cardElements[i + j], { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
          const image = canvas.toDataURL("image/png");
          const ratio = Math.min(cellWidth / canvas.width, cellHeight / canvas.height);
          const width = canvas.width * ratio;
          const height = canvas.height * ratio;
          const x = margin + (j % 2) * (cellWidth + margin) + (cellWidth - width) / 2;
          const y = margin + Math.floor(j / 2) * (cellHeight + margin) + (cellHeight - height) / 2;
          pdf.addImage(image, "PNG", x, y, width, height);
        }
      }
      pdf.save(`${(occasionName.trim() || "bingozone").replace(/[^a-z0-9-_]/gi, "-")}-bingo-cards.pdf`);
    } catch {
      setError("PDF export didn't finish. Please try again.");
    } finally {
      setDownloadLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <Navbar />
      <section className="generator-page">
        <Link href="/create-ticket" className="back-link"><ArrowLeft size={16} /> All card formats</Link>
        <div className="generator-heading">
          <div className="eyebrow"><Ticket size={15} /> Your card studio</div>
          <p className="page-step">02 <span> / 02 · MAKE IT YOURS</span></p>
          <h1 className="page-title">{is90 ? "90-ball" : "75-ball"} cards,<br /><span>made for your crew.</span></h1>
          <p className="page-lead">A few little details, a click of a button, and you&apos;ll have unique cards ready to print and play.</p>
        </div>

        <div className="generator-layout">
          <section className="setup-panel">
            <div className="panel-heading"><span className="step-number">1</span><div><h2>Set up your cards</h2><p>Tell us what your game night looks like.</p></div></div>
            <label className="field-label" htmlFor="occasionName">Give your game a name <span>Optional</span></label>
            <input id="occasionName" type="text" value={occasionName} maxLength={60} onChange={(e) => setOccasionName(e.target.value)} placeholder="e.g. Friday Family Bingo" className="fun-input" />
            <label className="field-label" htmlFor="cardCount">How many players?</label>
            <div className="count-control">
              <button type="button" aria-label="Remove one card" onClick={() => setCardCount((value) => Math.max(1, Number(value) - 1))}><span>−</span></button>
              <input id="cardCount" type="number" min="1" max="100" value={cardCount} onChange={(e) => setCardCount(e.target.value)} />
              <button type="button" aria-label="Add one card" onClick={() => setCardCount((value) => Math.min(100, Number(value) + 1))}><Plus size={18} /></button>
            </div>
            <p className="field-hint">Create between 1 and 100 unique cards in one batch.</p>
            {!is90 && <label className="toggle-row">
              <span className="toggle-copy"><strong>FREE centre square</strong><small>A little freebie in the middle of every card.</small></span>
              <input type="checkbox" checked={freeSpace} onChange={(e) => setFreeSpace(e.target.checked)} />
              <span className="toggle-visual" aria-hidden="true" />
            </label>}
            <button type="button" onClick={handleCreateCards} disabled={loading} className="primary-cta generator-submit">
              {loading ? <><Loader2 size={18} className="animate-spin" /> Making your cards…</> : <><Sparkles size={18} /> Generate my cards</>}
            </button>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="reassurance"><Check size={16} /> Every card is unique and ready to print.</div>
          </section>

          <aside className="how-panel">
            <div className="mini-ticket" aria-hidden="true">
              <div className="mini-ticket-top"><span>B</span><span>I</span><span>N</span><span>G</span><span>O</span></div>
              <div className={is90 ? "mini-ticket-grid ninety" : "mini-ticket-grid"}>{Array.from({ length: is90 ? 27 : 25 }, (_, i) => <span key={i} className={i === 12 && freeSpace && !is90 ? "free" : i % 7 === 0 ? "hit" : ""}>{i === 12 && freeSpace && !is90 ? "FREE" : (i * 7 + 11) % (is90 ? 90 : 75) + 1}</span>)}</div>
            </div>
            <h3>Made for the good bits.</h3>
            <p>Print at home, take them to the party or share the PDF with your group. The fun part is up to you.</p>
            <div className="how-list"><span><Printer size={17} /> Print-friendly PDF</span><span><Sparkles size={17} /> Unique number combinations</span><span><Ticket size={17} /> Easy to hand out</span></div>
          </aside>
        </div>

        {cards.length > 0 && <section className="results-section" id="bingo-cards-container">
          <div className="results-heading"><div><div className="eyebrow"><Check size={14} /> Your cards are ready</div><h2>{cards.length} cards. One great game.</h2><p>{occasionName.trim() || "Bingo night"} · {is90 ? "90-ball" : "75-ball"} format</p></div>
            <button type="button" onClick={handleDownloadPDF} disabled={downloadLoading} className="download-button">{downloadLoading ? <Loader2 size={17} className="animate-spin" /> : <Download size={17} />}{downloadLoading ? "Preparing PDF…" : "Download all as PDF"}</button>
          </div>
          <div className="generated-card-grid">
            {cards.map((card, index) => <article key={card.code || index} className="bingo-card generated-ticket">
              <div className="ticket-heading"><div><span>BINGOZONE · {is90 ? "90" : "75"} BALL</span><strong>{occasionName.trim() || "Bingo night"}</strong></div><small>#{String(index + 1).padStart(2, "0")}</small></div>
              <table className={is90 ? "ticket-table ninety" : "ticket-table"}><tbody>{card.card.map((row, rowIndex) => <tr key={rowIndex}>{row.map((number, colIndex) => {
                const isFree = !is90 && card.withFreeSpace && rowIndex === Math.floor(card.card.length / 2) && colIndex === Math.floor(row.length / 2);
                return <td key={colIndex} className={isFree ? "ticket-free" : number ? "ticket-number" : "ticket-empty"}>{number || (isFree ? "FREE" : "")}</td>;
              })}</tr>)}</tbody></table>
              <div className="ticket-code">PLAYER CODE <strong>{card.code}</strong></div>
            </article>)}
          </div>
        </section>}
      </section>
      <footer className="site-footer"><span>BingoZone</span> · Made for moments that matter.</footer>
    </main>
  );
}
