'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, Play, RefreshCw, Calendar, ArrowLeft, Volume2, Check } from 'lucide-react';
import { speak } from '@/lib/speak';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AuthModal from '@/components/AuthModal';
import { useAuthAction } from '@/hooks/useAuthAction';
import { saveQuizProgress } from '@/lib/progress';

const MONTHS = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
];

export default function MonthsOfTheYearPage() {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastMatched, setLastMatched] = useState<string | null>(null);
  const wantListeningRef = useRef(false);
  const { performAction, showAuthModal, setShowAuthModal } = useAuthAction();

  const currentIndexRef = useRef(currentIndex);

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const handleMatch = useCallback(() => {
    if (currentIndexRef.current < MONTHS.length) {
      const nextIndex = currentIndexRef.current + 1;
      setCurrentIndex(nextIndex);
      setLastMatched(MONTHS[currentIndexRef.current]);
      setTimeout(() => setLastMatched(null), 1500);

      if (nextIndex === MONTHS.length) {
        saveQuizProgress({
          quiz_id: 'months-of-the-year',
          score: MONTHS.length,
          total_questions: MONTHS.length
        });
      }
    }
  }, []);

  useEffect(() => {
    if (!started || !isListening) return;
    wantListeningRef.current = true;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Speech recognition is not supported in this browser. Please use Chrome.");
      return;
    }

    // Common mishearings of month names
    const ALIASES: Record<string, string[]> = {
      JANUARY: ['january', 'januari'],
      FEBRUARY: ['february', 'februari', 'febuary'],
      MARCH: ['march', 'marsh', 'mark'],
      APRIL: ['april', 'apryl'],
      MAY: ['may', 'mei', 'me'],
      JUNE: ['june', 'jun'],
      JULY: ['july', 'julai'],
      AUGUST: ['august', 'augusts'],
      SEPTEMBER: ['september', 'septiembre'],
      OCTOBER: ['october', 'octobre'],
      NOVEMBER: ['november', 'novembre'],
      DECEMBER: ['december', 'decembre'],
    };

    let recognition: any = null;
    let stopped = false;

    const start = () => {
      if (stopped || !wantListeningRef.current) return;
      recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 3;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        const target = MONTHS[currentIndexRef.current];
        if (!target) return;
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          for (let a = 0; a < result.length; a++) {
            const text = result[a].transcript.trim().toLowerCase();
            if (a === 0 && text) setTranscript(text);
            const words = text.replace(/[^a-z\s]/g, '').split(/\s+/);
            if (ALIASES[target].some(alias => words.includes(alias))) {
              handleMatch();
              return;
            }
          }
        }
      };

      recognition.onerror = (event: any) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setError("Microphone permission denied.");
          wantListeningRef.current = false;
          setIsListening(false);
        }
      };

      recognition.onend = () => {
        // Android ends recognition after a pause: restart with a fresh
        // instance so listening never silently dies.
        if (!stopped && wantListeningRef.current && currentIndexRef.current < MONTHS.length) {
          setTimeout(start, 250);
        }
      };

      try { recognition.start(); } catch { setTimeout(start, 400); }
    };

    start();
    return () => {
      stopped = true;
      wantListeningRef.current = false;
      try { recognition?.stop(); } catch {}
    };
  }, [started, isListening, handleMatch]);

  const startGame = () => {
    performAction(async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach(track => track.stop());
        setStarted(true);
        setIsListening(true);
        setError(null);
      } catch {
        setError("Microphone permission is required to play.");
      }
    });
  };

  const restartGame = () => {
    setCurrentIndex(0);
    setTranscript('');
    setIsListening(true);
  };

  const isFinished = currentIndex >= MONTHS.length;
  const targetMonth = !isFinished ? MONTHS[currentIndex] : "";

  return (
    <div className="min-h-screen bg-[#080e1a] transition-colors duration-300 overflow-hidden">
      <Navbar />

      <main className="relative w-screen h-screen">
        <AnimatePresence mode="wait">
          {!started && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 text-white p-8 text-center"
            >
              <div className="mb-8 flex justify-center">
                <div className="w-24 h-24 bg-yellow-500/10 rounded-3xl flex items-center justify-center">
                  <Calendar className="w-12 h-12 text-yellow-500" />
                </div>
              </div>
              <h1 className="text-6xl font-black mb-6 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 drop-shadow-lg font-headline">
                MONTH MASTER
              </h1>
              <p className="text-xl mb-8 max-w-md text-zinc-300 leading-relaxed">
                Say the name of the month when it appears to advance down the road.
                <br/><br/>
                <span className="text-sm text-zinc-400">Requires microphone permission.</span>
              </p>

              {error && (
                <div className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-200">
                  {error}
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startGame}
                className="flex items-center gap-3 px-10 py-5 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-full text-2xl transition-all hover:shadow-[0_0_30px_rgba(255,215,0,0.5)]"
              >
                <Play fill="currentColor" size={28} /> Start Playing
              </motion.button>
            </motion.div>
          )}

          {started && (
            <motion.div
              key="game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0"
            >
              {/* Road scene (lightweight: no giant 3D surface, no blur) */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none bg-gradient-to-b from-[#0b1220] via-[#080e1a] to-black">
                {/* horizon glow */}
                <div className="absolute left-1/2 top-[38%] -translate-x-1/2 w-[130vw] h-40 rounded-full bg-yellow-500/10 blur-3xl" />
                {/* road trapezoid */}
                <div
                  className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[150vw] sm:w-[900px] h-[62vh] bg-[#151515]"
                  style={{ clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)' }}
                >
                  {/* center dashes moving toward the viewer */}
                  <motion.div
                    className="absolute left-1/2 top-0 bottom-0 w-2 sm:w-3 -translate-x-1/2"
                    style={{
                      backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.85) 45%, transparent 45%)',
                      backgroundSize: '100% 90px',
                    }}
                    animate={{ backgroundPositionY: ['0px', '90px'] }}
                    transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }}
                  />
                </div>
                {/* yellow side lines */}
                <div className="absolute left-1/2 bottom-0 h-[62vh] w-[150vw] sm:w-[900px] -translate-x-1/2">
                  <div className="absolute bottom-0 left-[6%] w-2 sm:w-3 h-full bg-yellow-500 origin-bottom -rotate-[24deg] sm:-rotate-[20deg] rounded-full opacity-90" />
                  <div className="absolute bottom-0 right-[6%] w-2 sm:w-3 h-full bg-yellow-500 origin-bottom rotate-[24deg] sm:rotate-[20deg] rounded-full opacity-90" />
                </div>

                {/* next month, small on the horizon */}
                {!isFinished && currentIndex + 1 < MONTHS.length && (
                  <div className="absolute left-1/2 top-[34%] -translate-x-1/2 px-4 py-1.5 rounded-lg border border-yellow-500/40 bg-black/50 text-yellow-200/70 font-black tracking-widest text-sm sm:text-base whitespace-nowrap">
                    {MONTHS[currentIndex + 1]}
                  </div>
                )}

                {/* current month sign */}
                <AnimatePresence mode="wait">
                  {!isFinished && (
                    <motion.div
                      key={targetMonth}
                      initial={{ opacity: 0, scale: 0.55, y: -70 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 1.5, y: 130 }}
                      transition={{ type: 'spring', stiffness: 190, damping: 22 }}
                      className="absolute left-1/2 top-[46%] -translate-x-1/2 w-[86vw] max-w-[430px]"
                    >
                      <div className="bg-[#101828]/95 border-y-8 border-yellow-500 rounded-2xl px-4 py-7 sm:py-9 shadow-[0_24px_60px_rgba(0,0,0,0.65)] text-center">
                        <span className="text-white font-black text-4xl sm:text-6xl tracking-widest drop-shadow-[0_4px_4px_rgba(0,0,0,0.9)] break-words">
                          {targetMonth}
                        </span>
                      </div>
                      {/* sign posts */}
                      <div className="flex justify-between px-10">
                        <div className="w-2.5 h-16 bg-zinc-600 rounded-b" />
                        <div className="w-2.5 h-16 bg-zinc-600 rounded-b" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* progress */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {MONTHS.map((month, i) => (
                    <div
                      key={month}
                      className={`h-2 rounded-full transition-all duration-300 ${i < currentIndex ? 'w-6 bg-yellow-500' : i === currentIndex ? 'w-6 bg-white' : 'w-2 bg-zinc-600'}`}
                    />
                  ))}
                </div>
              </div>

              {/* UI Overlay */}
              {!isFinished && (
                <div className="absolute top-24 sm:top-32 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center w-full px-4 max-w-full">
                  <div className="bg-black/60 backdrop-blur-xl px-4 sm:px-8 py-3 sm:py-4 rounded-full border border-white/10 flex items-center gap-3 sm:gap-6 shadow-2xl min-w-0 sm:min-w-[300px] justify-center w-full sm:w-auto">
                    <div className={`p-2 sm:p-3 rounded-full transition-colors shrink-0 ${isListening ? 'bg-red-500 animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.6)]' : 'bg-zinc-600'}`}>
                      {isListening ? <Mic className="w-4 h-4 sm:w-6 sm:h-6 text-white" /> : <MicOff className="w-4 h-4 sm:w-6 sm:h-6 text-white" />}
                    </div>
                    <div className="text-white font-mono text-sm sm:text-xl min-w-0 flex-1 sm:min-w-[200px] text-center truncate px-2">
                      {transcript || <span className="text-zinc-500 italic">Listening...</span>}
                    </div>
                  </div>
                  <div className="mt-4 sm:mt-6 flex items-center gap-3">
                    <div className="text-yellow-400 font-black text-2xl sm:text-4xl drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] tracking-wide font-headline text-center">
                      Say: {targetMonth}
                    </div>
                    <button
                      onClick={() => speak(targetMonth.toLowerCase())}
                      className="p-3 rounded-2xl bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 transition-all shrink-0"
                      aria-label="Listen to the month"
                    >
                      <Volume2 className="w-6 h-6" />
                    </button>
                  </div>
                  {lastMatched && (
                    <div className="mt-3 flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/20 border border-green-500/40 text-green-300 font-bold">
                      <Check size={16} /> {lastMatched}
                    </div>
                  )}
                </div>
              )}

              {isFinished && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 text-white p-8 text-center backdrop-blur-md"
                >
                  <h2 className="text-7xl font-black mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 drop-shadow-lg font-headline">
                    YOU DID IT!
                  </h2>
                  <p className="text-2xl mb-12 text-zinc-300">You&apos;ve mastered all the months.</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={restartGame}
                      className="flex items-center gap-3 px-10 py-5 bg-yellow-500 text-black font-bold rounded-full text-2xl hover:bg-yellow-400 transition-all hover:scale-105 active:scale-95"
                    >
                      <RefreshCw size={28} /> Play Again
                    </motion.button>
                    <Link href="/">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-3 px-10 py-5 bg-white/10 text-white font-bold rounded-full text-2xl hover:bg-white/20 transition-all hover:scale-105 active:scale-95 border border-white/20 backdrop-blur-sm"
                      >
                        <ArrowLeft size={28} /> Back to Home
                      </motion.button>
                    </Link>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
}
