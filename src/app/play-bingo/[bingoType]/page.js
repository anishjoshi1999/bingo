"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowLeft, Check, ChevronRight, CircleHelp, History, Loader2, RotateCcw, Volume2, VolumeX, WandSparkles } from "lucide-react";

const getBallLabel = (number, is90) => is90 ? "CALL" : ["B", "I", "N", "G", "O"][Math.min(4, Math.floor((number - 1) / 15))];

export default function CallerBoard({ params }) {
  const is90 = params.bingoType === "90-ball";
  const totalNumbers = is90 ? 90 : 75;
  const [generatedNumbers, setGeneratedNumbers] = useState([]);
  const [recentNumber, setRecentNumber] = useState(null);
  const [showResetConfirmation, setShowResetConfirmation] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [animatingNumber, setAnimatingNumber] = useState(null);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [bingoCode, setBingoCode] = useState("");
  const [fetchedCard, setFetchedCard] = useState(null);
  const [searchError, setSearchError] = useState("");
  const [checkingCard, setCheckingCard] = useState(false);
  const audioContextRef = useRef(null);
  const animationRef = useRef(null);
  const drawTimeoutRef = useRef(null);

  useEffect(() => () => {
    if (animationRef.current) clearInterval(animationRef.current);
    if (drawTimeoutRef.current) clearTimeout(drawTimeoutRef.current);
    if (audioContextRef.current) audioContextRef.current.close();
  }, []);

  const playSound = (frequency = 640) => {
    if (!isAudioEnabled || typeof window === "undefined") return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioContextRef.current) audioContextRef.current = new AudioContextClass();
      const context = audioContextRef.current;
      if (context.state === "suspended") context.resume();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, context.currentTime);
      gain.gain.setValueAtTime(0.075, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.18);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.18);
    } catch {
      // Audio is a nice extra; the caller board still works without it.
    }
  };

  const generateRandomNumber = () => {
    if (isGenerating || generatedNumbers.length >= totalNumbers) return;
    setIsGenerating(true);
    animationRef.current = setInterval(() => {
      let candidate;
      do { candidate = Math.floor(Math.random() * totalNumbers) + 1; }
      while (generatedNumbers.includes(candidate));
      setAnimatingNumber(candidate);
    }, 85);
    drawTimeoutRef.current = setTimeout(() => {
      clearInterval(animationRef.current);
      let finalNumber;
      do { finalNumber = Math.floor(Math.random() * totalNumbers) + 1; }
      while (generatedNumbers.includes(finalNumber));
      setGeneratedNumbers((previous) => [...previous, finalNumber]);
      setRecentNumber(finalNumber);
      setAnimatingNumber(null);
      setIsGenerating(false);
      playSound(540 + (finalNumber % 8) * 45);
    }, 1050);
  };

  const resetGame = () => {
    if (animationRef.current) clearInterval(animationRef.current);
    if (drawTimeoutRef.current) clearTimeout(drawTimeoutRef.current);
    setGeneratedNumbers([]);
    setRecentNumber(null);
    setAnimatingNumber(null);
    setIsGenerating(false);
    setFetchedCard(null);
    setBingoCode("");
    setSearchError("");
    setShowResetConfirmation(false);
  };

  const checkWinner = async (event) => {
    event.preventDefault();
    setSearchError("");
    setFetchedCard(null);
    if (!bingoCode.trim()) {
      setSearchError("Enter the player code printed at the bottom of their ticket.");
      return;
    }
    setCheckingCard(true);
    try {
      const response = await fetch("/api/check-winner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: bingoCode.trim() }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "We couldn't find that ticket code.");
      setFetchedCard(data.card);
    } catch (error) {
      setSearchError(error.message || "We couldn't find that ticket code.");
    } finally {
      setCheckingCard(false);
    }
  };

  const called = new Set(generatedNumbers);
  const currentProgress = Math.round((generatedNumbers.length / totalNumbers) * 100);

  return (
    <main className="page-shell">
      <Navbar />
      <section className="caller-page">
        <div className="caller-topline">
          <Link href="/play-bingo" className="back-link"><ArrowLeft size={16} /> All game formats</Link>
          <span className="caller-live"><span /> CALLER BOARD READY</span>
        </div>
        <div className="caller-heading">
          <div><div className="eyebrow"><WandSparkles size={15} /> Your game night starts now</div><h1>{is90 ? "90-ball" : "75-ball"} <span>bingo.</span></h1><p>One number at a time. Keep the board on screen and let the room play along.</p></div>
          <div className="game-progress"><div><strong>{generatedNumbers.length}</strong><span>of {totalNumbers} called</span></div><div className="progress-track"><span style={{ width: `${currentProgress}%` }} /></div><small>{currentProgress}% through the game</small></div>
        </div>

        <div className="caller-layout">
          <section className="caller-board-panel">
            <div className="board-panel-heading"><div><span className="panel-kicker">THE NUMBER BOARD</span><h2>Keep your eyes on the numbers</h2></div><span className="board-legend"><i /> Called</span></div>
            {!is90 && <div className="board-letters" aria-hidden="true">{["B", "I", "N", "G", "O"].map((letter) => <span key={letter}>{letter}</span>)}</div>}
            <div className={is90 ? "number-board board-90" : "number-board board-75"} style={{ gridTemplateColumns: is90 ? "repeat(10, minmax(0, 1fr))" : "repeat(5, minmax(0, 1fr))" }}>
              {Array.from({ length: totalNumbers }, (_, index) => {
                const number = is90 ? index + 1 : (index % 5) * 15 + Math.floor(index / 5) + 1;
                const isCalled = called.has(number);
                const isCurrent = number === recentNumber;
                const isAnimating = number === animatingNumber && !isCalled;
                return <div key={number} className={`number-tile ${isCalled ? "is-called" : ""} ${isCurrent ? "is-current" : ""} ${isAnimating ? "is-rolling" : ""}`} aria-label={`Number ${number}${isCalled ? ", called" : ""}`}>{number}</div>;
              })}
            </div>
          </section>

          <aside className="caller-controls">
            <section className="current-call-card">
              <div className="current-call-top"><span className="panel-kicker">UP NEXT, THE BIG ONE</span><span className="call-sparkle">✦</span></div>
              <div className="current-ball-wrap">
                <div className={`current-ball ${recentNumber ? "has-number" : ""}`}>
                  <span>{recentNumber ? getBallLabel(recentNumber, is90) : "BINGO"}</span>
                  <strong>{recentNumber || "?"}</strong>
                </div>
              </div>
              <p>{isGenerating ? "Mixing up the balls…" : recentNumber ? "That's the latest number. Who's getting close?" : "Ready when you are. Draw the first number!"}</p>
              <button type="button" onClick={generateRandomNumber} disabled={isGenerating || generatedNumbers.length === totalNumbers} className="draw-button">
                {isGenerating ? "Drawing…" : generatedNumbers.length === totalNumbers ? "All numbers called!" : "Draw next number"} <ChevronRight size={18} />
              </button>
              <div className="caller-utilities">
                <button type="button" onClick={() => setIsAudioEnabled((enabled) => !enabled)} aria-pressed={isAudioEnabled}>{isAudioEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}{isAudioEnabled ? "Sound on" : "Sound off"}</button>
                <button type="button" onClick={() => setShowResetConfirmation(true)} disabled={isGenerating}><RotateCcw size={16} /> New game</button>
              </div>
            </section>

            <section className="history-panel">
              <div className="history-heading"><h2><History size={17} /> Called numbers</h2><span>{generatedNumbers.length}</span></div>
              {generatedNumbers.length === 0 ? <p className="empty-history">Your called numbers will show up here. Let&apos;s make the first one count!</p> : <div className="called-number-list">{[...generatedNumbers].reverse().map((number, index) => <span key={number} className={index === 0 ? "latest-called" : ""}><small>{getBallLabel(number, is90)}</small>{number}</span>)}</div>}
            </section>

            <form className="ticket-check-panel" onSubmit={checkWinner}>
              <div className="history-heading"><h2><Check size={17} /> Check a player&apos;s card</h2><CircleHelp size={16} /></div>
              <p>Enter the code printed on the bottom of their ticket.</p>
              <div className="code-entry"><input value={bingoCode} onChange={(event) => setBingoCode(event.target.value)} placeholder="e.g. A1B2C3" aria-label="Bingo ticket code" /><button type="submit" disabled={checkingCard}>{checkingCard ? <Loader2 size={17} className="animate-spin" /> : <ChevronRight size={18} />}</button></div>
              {searchError && <p className="form-error" role="alert">{searchError}</p>}
              {fetchedCard?.card?.length > 0 && <div className="checked-ticket"><strong>Ticket found!</strong><div className={is90 ? "checked-ticket-grid ninety" : "checked-ticket-grid"}>{fetchedCard.card.flat().map((number, index) => {
                const isFree = fetchedCard.withFreeSpace && index === Math.floor(fetchedCard.card.length * (fetchedCard.card[0]?.length || 0) / 2);
                const isHit = number && called.has(number);
                return <span key={index} className={isHit ? "hit" : isFree ? "free" : ""}>{number || (isFree ? "FREE" : "")}</span>;
              })}</div><small>Matched numbers are highlighted as they are called.</small></div>}
            </form>
          </aside>
        </div>
        {showResetConfirmation && <div className="dialog-backdrop" role="presentation"><section className="reset-dialog" role="dialog" aria-modal="true" aria-labelledby="reset-title"><span className="dialog-icon"><RotateCcw size={22} /></span><h2 id="reset-title">Start a fresh game?</h2><p>This clears the called numbers and the checked ticket from this board.</p><div><button type="button" onClick={() => setShowResetConfirmation(false)} className="dialog-cancel">Keep playing</button><button type="button" onClick={resetGame} className="dialog-confirm">Reset board</button></div></section></div>}
      </section>
      <footer className="site-footer"><span>BingoZone</span> · Made for moments that matter.</footer>
    </main>
  );
}
