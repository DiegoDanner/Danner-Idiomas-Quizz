'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useWakeLock } from '@/lib/useWakeLock';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, Play, RefreshCw, Calendar, ArrowLeft, Volume2, Check } from 'lucide-react';
import { speak } from '@/lib/speak';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AuthModal from '@/components/AuthModal';
import { useAuthAction } from '@/hooks/useAuthAction';
import { saveQuizProgress } from '@/lib/progress';

const CATEGORIES: Record<string, { label: string; items: string[] }> = {
  months: {
    label: 'Months',
    items: ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"],
  },
  days: {
    label: 'Days of the Week',
    items: ["MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY","SUNDAY"],
  },
  numbers: {
    label: 'Numbers 1–20',
    items: ["ONE","TWO","THREE","FOUR","FIVE","SIX","SEVEN","EIGHT","NINE","TEN","ELEVEN","TWELVE","THIRTEEN","FOURTEEN","FIFTEEN","SIXTEEN","SEVENTEEN","EIGHTEEN","NINETEEN","TWENTY"],
  },
  colors: {
    label: 'Colors',
    items: ["RED","BLUE","GREEN","YELLOW","ORANGE","PURPLE","PINK","BROWN","BLACK","WHITE"],
  },
};

// Common mishearings + digit forms the recognizer may return
const ALIASES: Record<string, string[]> = {
  JANUARY: ['january','januari'], FEBRUARY: ['february','februari','febuary'],
  MARCH: ['march','marsh','mark'], APRIL: ['april','apryl'], MAY: ['may','mei'],
  JUNE: ['june','jun'], JULY: ['july','julai'], AUGUST: ['august'],
  SEPTEMBER: ['september','septiembre'], OCTOBER: ['october'], NOVEMBER: ['november'],
  DECEMBER: ['december'],
  MONDAY: ['monday'], TUESDAY: ['tuesday','tuesdays'], WEDNESDAY: ['wednesday','wednesdays'],
  THURSDAY: ['thursday','thursdays'], FRIDAY: ['friday','fridays'],
  SATURDAY: ['saturday','saturdays'], SUNDAY: ['sunday','sundays'],
  ONE: ['one','1','won'], TWO: ['two','2','to','too'], THREE: ['three','3','tree'],
  FOUR: ['four','4','for'], FIVE: ['five','5'], SIX: ['six','6'], SEVEN: ['seven','7'],
  EIGHT: ['eight','8','ate'], NINE: ['nine','9'], TEN: ['ten','10'],
  ELEVEN: ['eleven','11'], TWELVE: ['twelve','12'], THIRTEEN: ['thirteen','13'],
  FOURTEEN: ['fourteen','14'], FIFTEEN: ['fifteen','15'], SIXTEEN: ['sixteen','16'],
  SEVENTEEN: ['seventeen','17'], EIGHTEEN: ['eighteen','18'], NINETEEN: ['nineteen','19'],
  TWENTY: ['twenty','20'],
  RED: ['red','read'], BLUE: ['blue'], GREEN: ['green'], YELLOW: ['yellow'],
  ORANGE: ['orange'], PURPLE: ['purple'], PINK: ['pink'], BROWN: ['brown'],
  BLACK: ['black'], WHITE: ['white'],
};


// Distance between each month sign on the road
const SPACING = 900;
const INITIAL_OFFSET = 350;

function Cube({ month, positionY, isCurrent }: { month: string, positionY: number, isCurrent: boolean }) {
  return (
    <div
      className="absolute left-1/2 flex items-end justify-center w-[280px] sm:w-[350px] h-[160px] sm:h-[200px]"
      style={{
        bottom: `${positionY}px`,
        marginLeft: '-140px',
        transformStyle: 'preserve-3d',
        transform: 'rotateX(-90deg)',
        transformOrigin: 'bottom center',
        opacity: isCurrent ? 1 : 0.55,
      }}
    >
      <div className={`relative w-full h-[120px] sm:h-[160px] flex items-center justify-center ${isCurrent ? 'bg-[#1c2739] shadow-[0_20px_60px_rgba(255,215,0,0.35)]' : 'bg-[#141c2b] shadow-[0_20px_50px_rgba(0,0,0,0.5)]'} border-t-4 sm:border-t-8 border-b-4 sm:border-b-8 border-yellow-500 px-4 rounded-lg`}>
        <span className="text-white font-black text-3xl sm:text-6xl tracking-widest drop-shadow-[0_5px_5px_rgba(0,0,0,1)] text-center break-words">
          {month}
        </span>
      </div>
    </div>
  );
}

export default function MonthsOfTheYearPage() {
  useWakeLock();
  const [started, setStarted] = useState(false);
  const [category, setCategory] = useState<keyof typeof CATEGORIES>('months');
  const ITEMS = CATEGORIES[category].items;
  const itemsRef = useRef(ITEMS);
  itemsRef.current = ITEMS;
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
    if (currentIndexRef.current < itemsRef.current.length) {
      const nextIndex = currentIndexRef.current + 1;
      setCurrentIndex(nextIndex);
      setLastMatched(itemsRef.current[currentIndexRef.current]);
      setTimeout(() => setLastMatched(null), 1500);

      if (nextIndex === itemsRef.current.length) {
        saveQuizProgress({
          quiz_id: 'months-of-the-year',
          score: itemsRef.current.length,
          total_questions: itemsRef.current.length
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
        const target = itemsRef.current[currentIndexRef.current];
        if (!target) return;
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          for (let a = 0; a < result.length; a++) {
            const text = result[a].transcript.trim().toLowerCase();
            if (a === 0 && text) setTranscript(text);
            const words = text.replace(/[^a-z0-9\s]/g, '').split(/\s+/);
            if ((ALIASES[target] || [target.toLowerCase()]).some(alias => words.includes(alias))) {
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
        if (!stopped && wantListeningRef.current && currentIndexRef.current < itemsRef.current.length) {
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

  const isFinished = currentIndex >= ITEMS.length;
  const targetMonth = !isFinished ? ITEMS[currentIndex] : "";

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
                SAY IT DOWN THE ROAD
              </h1>
              <p className="text-xl mb-8 max-w-md text-zinc-300 leading-relaxed">
                Pick a list, then say each word when it appears to advance down the road.
                <br/><br/>
                <span className="text-sm text-zinc-400">Requires microphone permission.</span>
              </p>

              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {(Object.keys(CATEGORIES) as (keyof typeof CATEGORIES)[]).map(key => (
                  <button
                    key={key}
                    onClick={() => { setCategory(key); setCurrentIndex(0); setTranscript(''); }}
                    className={`px-5 py-2.5 rounded-full font-bold transition-all ${category === key ? 'bg-yellow-500 text-black' : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'}`}
                  >
                    {CATEGORIES[key].label}
                  </button>
                ))}
              </div>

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
              {/* 3D road scene, optimized: only nearby signs rendered,
                  no backdrop blur, no noise texture, GPU-friendly transform */}
              <div className="absolute inset-0 perspective-container flex items-center justify-center pointer-events-none overflow-hidden">
                <div className="camera-tilt">
                  <motion.div
                    className="road-surface"
                    style={{ willChange: 'transform', height: `${ITEMS.length * SPACING + 3000}px` }}
                    animate={{ y: currentIndex * SPACING }}
                    transition={{ type: 'spring', stiffness: 55, damping: 20, mass: 1 }}
                  >
                    {/* center dashes as small pieces near the player:
                        one giant gradient element paints unreliably on phones */}
                    {Array.from({ length: 40 }, (_, k) => {
                      const dashIndex = Math.max(0, currentIndex * 5 - 10) + k;
                      return (
                        <div
                          key={dashIndex}
                          className="absolute left-1/2 w-[14px] h-[90px] bg-white/80 rounded"
                          style={{ bottom: `${dashIndex * 180}px`, marginLeft: '-7px' }}
                        />
                      );
                    })}
                    {ITEMS.map((month, i) =>
                      i >= currentIndex - 1 && i <= currentIndex + 2 ? (
                        <Cube
                          key={month}
                          month={month}
                          positionY={i * SPACING + INITIAL_OFFSET}
                          isCurrent={i === currentIndex}
                        />
                      ) : null
                    )}
                  </motion.div>
                </div>
                {/* progress */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 z-40">
                  {ITEMS.map((month, i) => (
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
                      aria-label="Listen to the word"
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
