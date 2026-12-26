'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft, ChevronRight, Shuffle, Languages, MessageSquareQuote,
  Volume2, Check, Lightbulb, BookOpenText, RotateCcw,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import AuthModal from '@/components/AuthModal';
import { useAuthAction } from '@/hooks/useAuthAction';
import { speak } from '@/lib/speak';
import { EXPRESSION_CATEGORIES, EXPRESSIONS, Expression } from '@/lib/expressions-data';

const STORAGE_KEY = 'english_expressions_mastered_v1';

export default function EnglishExpressionsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [deck, setDeck] = useState<Expression[]>(EXPRESSIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [englishFront, setEnglishFront] = useState(true);
  const [masteredIds, setMasteredIds] = useState<Set<number>>(new Set());
  const [openTip, setOpenTip] = useState<'situation' | 'example' | null>(null);
  const { showAuthModal, setShowAuthModal } = useAuthAction();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setMasteredIds(new Set(JSON.parse(raw) as number[]));
    } catch {}
  }, []);

  const filtered = useMemo(
    () => (activeCategory === 'all' ? deck : deck.filter(e => e.categoryId === activeCategory)),
    [deck, activeCategory],
  );
  const current = filtered[Math.min(currentIndex, filtered.length - 1)] ?? filtered[0];
  const category = EXPRESSION_CATEGORIES.find(c => c.id === current?.categoryId);
  const isMastered = current ? masteredIds.has(current.id) : false;

  const go = (delta: number) => {
    setIsFlipped(false);
    setOpenTip(null);
    setCurrentIndex(prev => (prev + delta + filtered.length) % filtered.length);
  };

  const pickCategory = (id: string) => {
    setActiveCategory(id);
    setCurrentIndex(0);
    setIsFlipped(false);
    setOpenTip(null);
  };

  const shuffle = () => {
    const shuffled = [...EXPRESSIONS];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setDeck(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const toggleMastered = () => {
    if (!current) return;
    setMasteredIds(prev => {
      const next = new Set(prev);
      if (next.has(current.id)) next.delete(current.id); else next.add(current.id);
      try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...next])); } catch {}
      return next;
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === ' ') { e.preventDefault(); setIsFlipped(f => !f); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!current) return null;

  const frontText = englishFront ? current.en : current.pt;
  const backText = englishFront ? current.pt : current.en;

  return (
    <div className="min-h-screen bg-[#070b16] text-white">
      <Navbar />

      {/* category icon bar, like the original site */}
      <div className="pt-24 border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <button onClick={() => go(-1)} className="text-zinc-400 hover:text-white transition-colors" aria-label="Previous card">
            <ChevronLeft size={20} />
          </button>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => pickCategory('all')}
              title="All expressions"
              className={`w-11 h-11 rounded-full flex items-center justify-center text-lg transition-all ${activeCategory === 'all' ? 'bg-violet-600 ring-2 ring-violet-400' : 'bg-[#121a2e] border border-white/10 hover:bg-[#1a2440]'}`}
            >
              📚
            </button>
            {EXPRESSION_CATEGORIES.map(c => (
              <button
                key={c.id}
                onClick={() => pickCategory(c.id)}
                title={c.name}
                className={`w-11 h-11 rounded-full flex items-center justify-center text-lg transition-all ${activeCategory === c.id ? 'bg-violet-600 ring-2 ring-violet-400' : 'bg-[#121a2e] border border-white/10 hover:bg-[#1a2440]'}`}
              >
                {c.icon}
              </button>
            ))}
          </div>
          <button onClick={() => go(1)} className="text-zinc-400 hover:text-white transition-colors" aria-label="Next card">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 pt-10 pb-16">
        {/* progress */}
        <div className="flex items-center justify-between mb-3">
          <span className="font-bold text-lg">Card {Math.min(currentIndex + 1, filtered.length)} of {filtered.length}</span>
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm font-bold">
            ✓ Mastered: {masteredIds.size} / {EXPRESSIONS.length}
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-[#161f38] overflow-hidden mb-8">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-600 to-purple-500 transition-all duration-300"
            style={{ width: `${(Math.min(currentIndex + 1, filtered.length) / filtered.length) * 100}%` }}
          />
        </div>

        {/* wide flip card */}
        <div
          className="relative w-full aspect-[16/10] sm:aspect-[16/8] perspective-1000 cursor-pointer select-none"
          onClick={() => setIsFlipped(f => !f)}
        >
          <motion.div
            className="w-full h-full relative preserve-3d"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            {/* Front */}
            <div className="absolute inset-0 backface-hidden bg-[#0d1426] rounded-[2rem] border border-white/10 shadow-2xl p-6 sm:p-10 flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <span className="px-4 py-1.5 rounded-full bg-violet-600/15 border border-violet-500/30 text-violet-200 text-sm font-bold">
                  {category?.icon} {category?.number}. {category?.name}
                </span>
                <div className="flex items-center gap-2">
                  {isMastered && (
                    <span className="px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm font-bold">✓ Mastered</span>
                  )}
                  {englishFront && (
                    <button
                      onClick={e => { e.stopPropagation(); speak(current.en); }}
                      className="p-3 rounded-2xl bg-white/5 border border-white/10 text-zinc-200 hover:bg-white/10 transition-all"
                      aria-label="Listen to the expression"
                    >
                      <Volume2 size={20} />
                    </button>
                  )}
                </div>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-500 mb-5">
                  {englishFront ? 'US English Saying' : 'BR Expressão em Português'}
                </span>
                <h2 className="text-4xl sm:text-6xl font-headline font-black leading-tight">{frontText}</h2>
              </div>
              <p className="text-center text-zinc-500">
                ⟳ Click card or press <span className="px-2 py-0.5 rounded bg-white/10 border border-white/10 text-zinc-300 text-sm">Space</span> to flip
              </p>
            </div>

            {/* Back */}
            <div className="absolute inset-0 backface-hidden bg-[#0d1426] rounded-[2rem] border border-violet-500/25 shadow-2xl p-6 sm:p-10 flex flex-col [transform:rotateY(180deg)]">
              <div className="flex items-start justify-between gap-3">
                <span className="px-4 py-1.5 rounded-full bg-violet-600/15 border border-violet-500/30 text-violet-200 text-sm font-bold">
                  {category?.icon} {category?.number}. {category?.name}
                </span>
                {!englishFront && (
                  <button
                    onClick={e => { e.stopPropagation(); speak(current.en); }}
                    className="p-3 rounded-2xl bg-white/5 border border-white/10 text-zinc-200 hover:bg-white/10 transition-all"
                    aria-label="Listen to the expression"
                  >
                    <Volume2 size={20} />
                  </button>
                )}
              </div>
              <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-500 mb-5">
                  {englishFront ? 'BR Tradução em Português' : 'US English Saying'}
                </span>
                <h2 className="text-4xl sm:text-6xl font-headline font-black leading-tight text-violet-300">{backText}</h2>
                <p className="mt-5 text-lg text-zinc-400 italic">“{englishFront ? current.en : current.pt}”</p>
              </div>
              <p className="text-center text-zinc-500">Click card to flip back ↺</p>
            </div>
          </motion.div>
        </div>

        {/* tips */}
        <div className="mt-6 space-y-3">
          <div className="flex gap-3">
            <button
              onClick={() => setOpenTip(openTip === 'situation' ? null : 'situation')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${openTip === 'situation' ? 'bg-violet-600 text-white' : 'bg-[#121a2e] border border-white/10 text-zinc-300 hover:bg-[#1a2440]'}`}
            >
              <Lightbulb size={16} /> When to use it
            </button>
            <button
              onClick={() => setOpenTip(openTip === 'example' ? null : 'example')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${openTip === 'example' ? 'bg-violet-600 text-white' : 'bg-[#121a2e] border border-white/10 text-zinc-300 hover:bg-[#1a2440]'}`}
            >
              <BookOpenText size={16} /> Example
            </button>
            <button
              onClick={toggleMastered}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${isMastered ? 'bg-emerald-500 text-white' : 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20'}`}
            >
              <Check size={16} /> {isMastered ? 'Mastered' : 'Mark as mastered'}
            </button>
          </div>
          {openTip === 'situation' && (
            <div className="p-5 rounded-2xl bg-[#0d1426] border border-white/10 text-zinc-300 leading-relaxed">{current.situation}</div>
          )}
          {openTip === 'example' && (
            <div className="p-5 rounded-2xl bg-[#0d1426] border border-white/10">
              <div className="flex items-start gap-3">
                <p className="flex-1 font-medium leading-relaxed">{current.example}</p>
                <button onClick={() => speak(current.example)} className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-zinc-200 hover:bg-white/10 shrink-0" aria-label="Listen to the example">
                  <Volume2 size={18} />
                </button>
              </div>
              <p className="mt-2 text-zinc-400 italic">{current.examplePt}</p>
            </div>
          )}
        </div>

        {/* bottom controls, like the original */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
          <button onClick={() => go(-1)} className="py-4 rounded-2xl bg-[#121a2e] border border-white/10 font-bold hover:bg-[#1a2440] transition-all">
            ← Previous
          </button>
          <button onClick={() => setIsFlipped(f => !f)} className="py-4 rounded-2xl bg-[#121a2e] border border-white/10 font-bold text-violet-300 hover:bg-[#1a2440] transition-all">
            ⟳ Flip Card
          </button>
          <button onClick={shuffle} className="py-4 rounded-2xl bg-[#121a2e] border border-white/10 font-bold hover:bg-[#1a2440] transition-all flex items-center justify-center gap-2">
            <Shuffle size={16} /> Shuffle
          </button>
          <button onClick={() => go(1)} className="py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-500 font-black text-lg shadow-lg shadow-violet-600/30 hover:opacity-90 transition-all">
            Next →
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 mt-6">
          <p className="text-sm text-zinc-500">
            Shortcuts: <span className="px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">←</span> Previous •{' '}
            <span className="px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">Space</span> Flip •{' '}
            <span className="px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">→</span> Next
          </p>
          <button
            onClick={() => { setEnglishFront(f => !f); setIsFlipped(false); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#121a2e] border border-white/10 text-sm font-bold text-zinc-300"
          >
            <Languages size={14} /> {englishFront ? 'EN → PT' : 'PT → EN'}
          </button>
        </div>
      </main>
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
}
