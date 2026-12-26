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

  if (!current) return null;

  const frontText = englishFront ? current.en : current.pt;
  const backText = englishFront ? current.pt : current.en;

  return (
    <div className="min-h-screen bg-white dark:bg-[#080e1a] transition-colors duration-300">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-4xl mx-auto flex flex-col items-center">
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#6cb2ff]/10 text-[#6cb2ff] rounded-full text-sm font-bold mb-4"
          >
            <MessageSquareQuote size={16} />
            <span>Expressions Module</span>
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-headline font-black text-gray-900 dark:text-[#e5ebfc] mb-3">
            English Expressions
          </h1>
          <p className="text-gray-500 dark:text-[#a5abbb] max-w-xl mx-auto">
            48 sayings English speakers really use, with the Portuguese equivalent,
            the situation to use each one, and an example.
          </p>
        </div>

        {/* Category chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          <button
            onClick={() => pickCategory('all')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === 'all' ? 'bg-[#6cb2ff] text-[#002442]' : 'bg-gray-100 dark:bg-[#121a28] text-gray-700 dark:text-[#a5abbb] hover:bg-gray-200 dark:hover:bg-[#1d2636]'}`}
          >
            All ({EXPRESSIONS.length})
          </button>
          {EXPRESSION_CATEGORIES.map(c => (
            <button
              key={c.id}
              onClick={() => pickCategory(c.id)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === c.id ? 'bg-[#6cb2ff] text-[#002442]' : 'bg-gray-100 dark:bg-[#121a28] text-gray-700 dark:text-[#a5abbb] hover:bg-gray-200 dark:hover:bg-[#1d2636]'}`}
            >
              {c.icon} {c.name}
            </button>
          ))}
        </div>

        {/* Progress */}
        <div className="w-full max-w-md mb-6">
          <div className="flex justify-between text-xs font-bold text-gray-400 mb-2">
            <span>Card {Math.min(currentIndex + 1, filtered.length)} of {filtered.length}</span>
            <span className="text-green-500">✓ Mastered: {masteredIds.size} / {EXPRESSIONS.length}</span>
          </div>
          <div className="h-2 rounded-full bg-gray-100 dark:bg-[#121a28] overflow-hidden">
            <div
              className="h-full bg-[#6cb2ff] rounded-full transition-all duration-300"
              style={{ width: `${((Math.min(currentIndex + 1, filtered.length)) / filtered.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Flip card */}
        <div
          className="relative w-full max-w-md aspect-[3/4] max-h-[520px] perspective-1000 cursor-pointer select-none"
          onClick={() => setIsFlipped(f => !f)}
        >
          <motion.div
            className="w-full h-full relative preserve-3d"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            {/* Front */}
            <div className="absolute inset-0 backface-hidden bg-white dark:bg-[#121a28] rounded-[2.5rem] shadow-2xl border border-gray-200 dark:border-[#424855]/10 p-8 flex flex-col">
              <span className="text-[10px] font-mono text-[#6cb2ff] uppercase tracking-[0.2em] font-bold">
                {category?.icon} {category?.number}. {category?.name}
              </span>
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
                  {englishFront ? '🇺🇸 English Saying' : '🇧🇷 Expressão em Português'}
                </span>
                <div className="flex items-center justify-center gap-3">
                  <h2 className="text-3xl md:text-4xl font-headline font-bold text-gray-900 dark:text-[#e5ebfc] leading-tight">
                    {frontText}
                  </h2>
                  {englishFront && (
                    <button
                      onClick={e => { e.stopPropagation(); speak(current.en); }}
                      className="p-3 rounded-2xl bg-[#6cb2ff]/10 text-[#6cb2ff] hover:bg-[#6cb2ff]/20 transition-all shrink-0"
                      aria-label="Listen to the expression"
                    >
                      <Volume2 className="w-6 h-6" />
                    </button>
                  )}
                </div>
              </div>
              <p className="text-center text-[10px] uppercase tracking-[0.2em] text-gray-300 dark:text-gray-500 font-bold">
                Tap the card to flip
              </p>
            </div>

            {/* Back */}
            <div className="absolute inset-0 backface-hidden bg-gray-50 dark:bg-[#121a28] rounded-[2.5rem] shadow-2xl border border-[#6cb2ff]/20 p-8 flex flex-col [transform:rotateY(180deg)]">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-[#6cb2ff] uppercase tracking-[0.2em] font-bold">
                  {englishFront ? '🇧🇷 Tradução' : '🇺🇸 English Saying'}
                </span>
                <RotateCcw size={18} className="text-[#6cb2ff]" />
              </div>
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <div className="flex items-center justify-center gap-3">
                  <h2 className="text-3xl md:text-4xl font-headline font-bold leading-tight text-[#6cb2ff]">
                    {backText}
                  </h2>
                  {!englishFront && (
                    <button
                      onClick={e => { e.stopPropagation(); speak(current.en); }}
                      className="p-3 rounded-2xl bg-[#6cb2ff]/10 text-[#6cb2ff] hover:bg-[#6cb2ff]/20 transition-all shrink-0"
                      aria-label="Listen to the expression"
                    >
                      <Volume2 className="w-6 h-6" />
                    </button>
                  )}
                </div>
                <p className="mt-4 text-base text-gray-500 dark:text-[#a5abbb] italic">
                  “{englishFront ? current.en : current.pt}”
                </p>
              </div>
              <p className="text-center text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">
                Tap to flip back
              </p>
            </div>
          </motion.div>
        </div>

        {/* Tips */}
        <div className="w-full max-w-md mt-6 space-y-3">
          <div className="flex gap-3">
            <button
              onClick={() => setOpenTip(openTip === 'situation' ? null : 'situation')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${openTip === 'situation' ? 'bg-[#6cb2ff] text-[#002442]' : 'bg-gray-100 dark:bg-[#121a28] text-gray-700 dark:text-[#a5abbb]'}`}
            >
              <Lightbulb size={16} /> When to use it
            </button>
            <button
              onClick={() => setOpenTip(openTip === 'example' ? null : 'example')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${openTip === 'example' ? 'bg-[#6cb2ff] text-[#002442]' : 'bg-gray-100 dark:bg-[#121a28] text-gray-700 dark:text-[#a5abbb]'}`}
            >
              <BookOpenText size={16} /> Example
            </button>
          </div>
          {openTip === 'situation' && (
            <div className="p-5 rounded-2xl bg-gray-50 dark:bg-[#121a28] border border-gray-200 dark:border-[#424855]/10 text-gray-700 dark:text-[#c8cede] leading-relaxed">
              {current.situation}
            </div>
          )}
          {openTip === 'example' && (
            <div className="p-5 rounded-2xl bg-gray-50 dark:bg-[#121a28] border border-gray-200 dark:border-[#424855]/10">
              <div className="flex items-start gap-3">
                <p className="flex-1 text-gray-900 dark:text-[#e5ebfc] font-medium leading-relaxed">{current.example}</p>
                <button
                  onClick={() => speak(current.example)}
                  className="p-2.5 rounded-xl bg-[#6cb2ff]/10 text-[#6cb2ff] hover:bg-[#6cb2ff]/20 transition-all shrink-0"
                  aria-label="Listen to the example"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
              <p className="mt-2 text-gray-500 dark:text-[#a5abbb] italic">{current.examplePt}</p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 mt-8">
          <button onClick={() => go(-1)} className="p-4 rounded-2xl bg-gray-100 dark:bg-[#121a28] text-gray-700 dark:text-[#e5ebfc] hover:bg-gray-200 dark:hover:bg-[#1d2636] transition-all" aria-label="Previous card">
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={toggleMastered}
            className={`flex items-center gap-2 px-5 py-4 rounded-2xl font-bold transition-all ${isMastered ? 'bg-green-500 text-white' : 'bg-green-500/10 text-green-600 dark:text-green-400 hover:bg-green-500/20'}`}
          >
            <Check size={18} /> {isMastered ? 'Mastered' : 'Mark as mastered'}
          </button>
          <button onClick={() => go(1)} className="p-4 rounded-2xl bg-[#6cb2ff] text-[#002442] hover:bg-[#58a2f0] transition-all" aria-label="Next card">
            <ChevronRight size={22} />
          </button>
        </div>
        <div className="flex gap-3 mt-4">
          <button onClick={shuffle} className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gray-100 dark:bg-[#121a28] text-sm font-bold text-gray-700 dark:text-[#a5abbb]">
            <Shuffle size={15} /> Shuffle
          </button>
          <button
            onClick={() => { setEnglishFront(f => !f); setIsFlipped(false); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gray-100 dark:bg-[#121a28] text-sm font-bold text-gray-700 dark:text-[#a5abbb]"
          >
            <Languages size={15} /> {englishFront ? 'EN → PT' : 'PT → EN'}
          </button>
        </div>
      </main>
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
}
