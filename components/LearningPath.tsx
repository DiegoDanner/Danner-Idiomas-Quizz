'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, Star, Lock, MapPin } from 'lucide-react';
import { getUserProgress } from '@/lib/progress';

interface Step { title: string; pt: string; href: string; quizId?: string; emoji: string; }
interface Unit { name: string; color: string; steps: Step[]; }

const UNITS: Unit[] = [
  { name: 'Unit 1 · First Steps — Primeiros passos', color: '#91f8b8', steps: [
    { title: 'Verb To Be', pt: 'am, is, are — o começo de tudo', href: '/quiz/verb-to-be', quizId: 'verb-to-be', emoji: '🌱' },
    { title: 'Pronouns', pt: 'I, you, he, she...', href: '/quiz/pronouns', quizId: 'pronouns', emoji: '👥' },
    { title: 'Say It Down the Road', pt: 'meses, dias, números e cores falando', href: '/quiz/months-of-the-year', quizId: 'months-of-the-year', emoji: '🛣️' },
    { title: 'Memory Match', pt: 'vocabulário de comida jogando', href: '/quiz/memory-match', quizId: 'memory-match', emoji: '🍎' },
  ]},
  { name: 'Unit 2 · Building Sentences — Montando frases', color: '#6cb2ff', steps: [
    { title: 'Object Pronouns', pt: 'me, him, her, them', href: '/quiz/object-pronouns', quizId: 'object-pronouns', emoji: '🎯' },
    { title: 'Third Person', pt: 'he/she/it + s', href: '/quiz/third-person', quizId: 'third-person', emoji: '👤' },
    { title: 'Questions to Practice', pt: 'como fazer perguntas', href: '/quiz/practice-questions', quizId: 'practice-questions', emoji: '❓' },
    { title: 'Sentences to Practice', pt: 'frases do dia a dia', href: '/quiz/practice-sentences', emoji: '💬' },
  ]},
  { name: 'Unit 3 · Growing — Evoluindo', color: '#bd9dff', steps: [
    { title: 'Comparative & Superlative', pt: 'faster, better, the best', href: '/quiz/comparative-superlative', quizId: 'comparative-superlative', emoji: '⚖️' },
    { title: 'Quiz about English', pt: 'fundamentos gerais', href: '/quiz/english', quizId: 'english-fundamentals', emoji: '🌍' },
    { title: 'Vocab Cards', pt: 'palavras por categoria', href: '/quiz/vocab-cards', emoji: '🃏' },
    { title: 'Storytelling Library', pt: 'leia historinhas em inglês', href: '/storytelling', emoji: '📖' },
  ]},
  { name: 'Unit 4 · Real Life — Vida real', color: '#fbbf24', steps: [
    { title: 'Doctor Phrases', pt: 'frases no médico', href: '/quiz/doctor-phrases', quizId: 'doctor-phrases', emoji: '🩺' },
    { title: 'Airport Preparation', pt: 'inglês de aeroporto e viagem', href: '/airport-master', emoji: '✈️' },
    { title: 'English Expressions', pt: 'expressões que nativos usam', href: '/quiz/english-expressions', emoji: '🗣️' },
    { title: 'Betty Botter Lab', pt: 'pronúncia e trava-língua', href: '/quiz/betty-botter', emoji: '🎤' },
  ]},
  { name: 'Unit 5 · Challenge — Desafio', color: '#f87171', steps: [
    { title: 'Daily Blitz', pt: 'mistura de tudo, 5 minutos', href: '/quiz/daily-blitz', quizId: 'daily-blitz', emoji: '⚡' },
    { title: 'Vocab Speed Game', pt: 'quantas palavras tu consegues falar?', href: '/quiz/vocab-speed-game', emoji: '🏎️' },
    { title: 'Stroop Test', pt: 'velocidade e cores', href: '/quiz/stroop-test', quizId: 'stroop-test', emoji: '🎨' },
  ]},
];

const OFFSETS = [0, 56, 84, 56, 0, -56, -84, -56];

export default function LearningPath() {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [visited, setVisited] = useState<Set<string>>(new Set());
  useEffect(()=>{ try{ setVisited(new Set(JSON.parse(localStorage.getItem('learning_path_visited')||'[]'))); }catch{} },[]);
  const markVisited=(href:string)=>{ setVisited(prev=>{ const n=new Set(prev); n.add(href); localStorage.setItem('learning_path_visited', JSON.stringify([...n])); return n; }); };
  const [open, setOpen] = useState(false);
  const [openUnit, setOpenUnit] = useState<number|null>(null);
  const [lockedMsg, setLockedMsg] = useState(false);
  const toggle=(v:boolean)=>{ setOpen(v); };
  useEffect(()=>{ if(sessionStorage.getItem('return_to_path')==='1'){ sessionStorage.removeItem('return_to_path'); setOpen(true); } },[]);
  useEffect(() => {
    getUserProgress().then((rows: any[]) => setDone(new Set(rows.map(r => r.quiz_id))));
  }, []);
  const flat = UNITS.flatMap(u => u.steps);
  const isStepDone = (s: Step) => s.quizId ? done.has(s.quizId) : visited.has(s.href);
  const currentIdx = flat.findIndex(s => !isStepDone(s));
  let idx = -1;
  const currentUnit = (()=>{ let n=0; for(let u=0;u<UNITS.length;u++){ for(const st of UNITS[u].steps){ if(n===currentIdx) return u; n++; } } return UNITS.length-1; })();
  const shownUnit = openUnit ?? currentUnit;
  if (!open) return (
    <section className="mb-12 rounded-2xl p-6 border border-[#6cb2ff]/30 bg-gradient-to-br from-[#123a6b]/10 to-transparent dark:from-[#123a6b]/60 dark:to-[#0e2a4d]/40">
      <h2 className="font-headline text-2xl font-extrabold text-gray-900 dark:text-[#e5ebfc]">🗺️ New here? Start here!</h2>
      <p className="text-gray-600 dark:text-[#a5abbb] mt-1 mb-4">É novo aqui? Siga a trilha, um passo de cada vez — sem se perder entre os módulos. 19 passos, do básico ao desafio.</p>
      <button onClick={()=>toggle(true)} className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#6cb2ff] text-[#002442] font-headline font-extrabold hover:brightness-110 active:scale-[0.99] transition">▶ Start the Path · Começar a trilha</button>
    </section>
  );
  return (
    <section className="mb-14">
      <div className="text-center mb-2">
        <h2 className="font-headline text-3xl font-extrabold text-gray-900 dark:text-[#e5ebfc]">🗺️ Your Learning Path</h2>
        <p className="text-gray-600 dark:text-[#a5abbb] mt-2">Follow the path — one step at a time.<br/>Siga a trilha, um passo de cada vez. 👇</p>
      </div>
      {lockedMsg && <div className="mt-4 text-center font-headline font-bold text-[#f87171]">🔒 Termine o passo atual primeiro · Finish the current step first</div>}
      {UNITS.map((unit, ui) => (
        <div key={unit.name} className="mt-8">
          <button onClick={()=>setOpenUnit(ui)} className="w-full rounded-2xl px-5 py-3 font-headline font-bold text-center border bg-gray-50 dark:bg-[#121a28] text-gray-900 dark:text-[#e5ebfc]" style={{ borderColor: unit.color + '66', boxShadow: `inset 0 0 0 1px ${unit.color}22`, opacity: ui===shownUnit?1:0.8 }}>{unit.name} <span style={{color:unit.color}}>{ui===shownUnit?'▴':'▾'}</span></button>
          <div className={ui===shownUnit ? "flex flex-col items-center py-6 gap-2" : "hidden"}>
            {unit.steps.map(step => {
              idx++;
              const i = idx;
              const isDone = isStepDone(step);
              const isCurrent = i === currentIdx;
              const locked = !isDone && !isCurrent && i > currentIdx;
              return (
                <div key={step.title} className="flex flex-col items-center" style={{ transform: `translateX(${OFFSETS[i % OFFSETS.length]}px)` }}>
                  {isCurrent && <div className="mb-1 px-3 py-1 rounded-xl bg-white dark:bg-[#121a28] border-2 font-headline font-bold text-sm animate-bounce" style={{ borderColor: unit.color, color: unit.color }}>START · COMECE AQUI</div>}
                  {locked ? (
                  <button type="button" aria-label={`${step.title} (bloqueado)`} className="group relative block cursor-not-allowed" onClick={()=>{ setLockedMsg(true); setTimeout(()=>setLockedMsg(false), 2500); }}>
                    <span className="flex items-center justify-center w-[72px] h-[72px] rounded-full text-3xl shadow-[0_6px_0_rgba(0,0,0,0.25)] active:translate-y-1 active:shadow-none transition-transform"
                      style={{ backgroundColor: isDone ? 'rgba(255,200,0,0.15)' : locked ? 'rgba(66,72,85,0.15)' : unit.color + '26', border: `2px solid ${isDone ? '#ffc800' : locked ? '#424855' : unit.color}`, opacity: locked ? 0.55 : 1 }}>
                      {isDone ? <Check className="w-9 h-9 text-[#ffc800]" strokeWidth={3.5} /> : locked ? <Lock className="w-7 h-7 text-gray-400 dark:text-[#a5abbb]" /> : <span>{step.emoji}</span>}
                    </span>
                    {isCurrent && <Star className="absolute -top-2 -right-2 w-6 h-6 text-[#ffc800] fill-[#ffc800]" />}
                  </button>
                  ) : (
                  <Link href={step.href} aria-label={step.title} className="group relative block" onClick={()=>{ sessionStorage.setItem('return_to_path','1'); if(!step.quizId) markVisited(step.href); }}>
                    <span className="flex items-center justify-center w-[72px] h-[72px] rounded-full text-3xl shadow-[0_6px_0_rgba(0,0,0,0.25)] active:translate-y-1 active:shadow-none transition-transform"
                      style={{ backgroundColor: isDone ? 'rgba(255,200,0,0.15)' : unit.color + '26', border: `2px solid ${isDone ? '#ffc800' : unit.color}` }}>
                      {isDone ? <Check className="w-9 h-9 text-[#ffc800]" strokeWidth={3.5} /> : <span>{step.emoji}</span>}
                    </span>
                    {isCurrent && <Star className="absolute -top-2 -right-2 w-6 h-6 text-[#ffc800] fill-[#ffc800]" />}
                  </Link>
                  )}
                  <div className="mt-2 text-center w-44">
                    <div className="font-headline font-bold text-sm text-gray-900 dark:text-[#e5ebfc] leading-tight">{step.title}</div>
                    <div className="text-xs text-gray-500 dark:text-[#a5abbb] leading-tight">{step.pt}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <p className="text-center text-sm text-gray-500 dark:text-[#a5abbb] flex items-center justify-center gap-1"><MapPin className="w-4 h-4" /> Finished the path? Explore all modules below. · Terminou a trilha? Explore todos os módulos abaixo.</p>
      <button onClick={()=>toggle(false)} className="mt-4 w-full py-3 rounded-xl bg-gray-100 dark:bg-[#121a28] text-[#6cb2ff] font-headline font-bold">▲ Hide path · Esconder trilha</button>
    </section>
  );
}
