'use client';

import { useState, useEffect } from 'react';
import { PageData, GlossaryWord } from '@/lib/stories';
import Page from './Page';
import { motion } from 'framer-motion';

interface BookProps {
  pages: PageData[];
  title: string;
  coverImage?: string;
  onWordClick: (id: string) => void;
  glossary: Record<string, GlossaryWord>;
  onTextChange?: (text: string) => void;
  sheetRequest?: { sheet: number; nonce: number } | null;
  onSheetChange?: (sheet: number) => void;
  highlight?: { pageIndex: number; char: number } | null;
}

export default function Book({ pages, title, coverImage, onWordClick, glossary, onTextChange, sheetRequest, onSheetChange, highlight }: BookProps) {

  const [currentSheet, setCurrentSheet] = useState(0);

  const sheets: any[] = [];

  // Sheet 0: Front=Cover, Back=Page 1 Image
  sheets.push({
    isFrontCover: true,
    front: null,
    back: pages[0],
    backType: 'image'
  });

  // Intermediate sheets
  for (let i = 0; i < pages.length - 1; i++) {
    sheets.push({
      front: pages[i],
      frontType: 'text',
      back: pages[i+1],
      backType: 'image'
    });
  }

  // Last sheet: Front=Last Page Text, Back=End
  sheets.push({
    isBackCover: true,
    front: pages[pages.length - 1],
    frontType: 'text',
    back: null
  });

  useEffect(() => {
    if (onTextChange) {
      if (currentSheet > 0 && currentSheet < sheets.length) {
        onTextChange(pages[currentSheet - 1].rawText);
      } else {
        onTextChange('');
      }
    }
  }, [currentSheet, pages, onTextChange, sheets.length]);

  useEffect(() => {
    if (sheetRequest) setCurrentSheet(Math.max(0, Math.min(sheetRequest.sheet, sheets.length)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheetRequest?.nonce]);

  useEffect(() => { onSheetChange?.(currentSheet); }, [currentSheet, onSheetChange]);

  const turnNext = () => {
    if (currentSheet < sheets.length) {
      setCurrentSheet(prev => prev + 1);
    }
  };

  const turnPrev = () => {
    if (currentSheet > 0) {
      setCurrentSheet(prev => prev - 1);
    }
  };

  const handleBookClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x < rect.width / 2) {
      turnPrev();
    } else {
      turnNext();
    }
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto aspect-[1/1.05] sm:aspect-[1.5/1] md:aspect-[2/1] [perspective:2500px] flex items-center justify-center p-0 sm:p-2" style={{ width: 'min(100%, calc((100dvh - 150px) * 1.9))' }}>
      <motion.div
        className="relative w-full h-full max-w-full sm:max-w-[96%] max-h-full sm:max-h-[96%] flex cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          x: currentSheet === 0 ? '-25%' : currentSheet === sheets.length ? '25%' : '0%',
          rotateY: currentSheet === 0 ? -14 : currentSheet === sheets.length ? 14 : 0,
          rotateX: currentSheet === 0 || currentSheet === sheets.length ? 4 : 0,
        }}
        transition={{ duration: 0.8, ease: [0.4, 0.0, 0.2, 1] }}
        onClick={handleBookClick}
      >
        {/* Ground shadow */}
        <div className="absolute -bottom-6 left-[8%] right-[8%] h-10 rounded-[50%] bg-black/50 blur-2xl pointer-events-none" style={{ transform: 'translateZ(-60px)' }} />
        {/* Page-block thickness (right + bottom edges) */}
        <div className="absolute top-[3px] bottom-[3px] right-0 w-1/2 translate-x-[7px] rounded-r-md pointer-events-none"
          style={{ background: 'repeating-linear-gradient(to right, #f5efe0 0 1px, #d8cfb8 1px 2px)', transform: 'translateZ(-8px)' }} />
        <div className="absolute left-1/2 right-[2px] bottom-0 h-[7px] translate-y-[7px] rounded-b-md pointer-events-none"
          style={{ background: 'repeating-linear-gradient(to bottom, #f5efe0 0 1px, #d8cfb8 1px 2px)', transform: 'translateZ(-8px)' }} />
        <div
          className="absolute inset-y-0 left-1/2 w-16 -ml-8 z-50 pointer-events-none"
          style={{
            opacity: 0.15,
            background: 'linear-gradient(to right, rgba(0,0,0,0.08), rgba(0,0,0,0.02), rgba(0,0,0,0.08))'
          }}
        ></div>

        {sheets.map((sheet, index) => {
          const isFlipped = currentSheet > index;
          const zIndex = isFlipped ? index : sheets.length - index;

          return (
            <motion.div
              key={index}
              className="absolute top-0 right-0 w-1/2 h-full origin-left pointer-events-none"
              initial={false}
              animate={{ rotateY: isFlipped ? -180 : 0 }}
              transition={{ duration: 0.8, ease: [0.4, 0.0, 0.2, 1] }}
              style={{
                zIndex,
                transformStyle: 'preserve-3d',
              }}
            >
              <div
                className={`absolute inset-0 w-full h-full rounded-r-md pointer-events-auto shadow-[-1px_0_2px_rgba(0,0,0,0.1)] overflow-hidden ${sheet.isFrontCover ? 'bg-[#2b3d4f]' : 'bg-[#fdfbf7] dark:bg-[#121a28]'}`}
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-black/5 to-transparent w-8 pointer-events-none" />
                {sheet.isFrontCover && (
                  <div className="relative w-full h-full">
                    {coverImage && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={coverImage} alt={title} className="absolute inset-0 w-full h-full object-cover" />
                    )}
                    <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black/55 via-black/20 to-transparent pointer-events-none" />
                    <div className="absolute inset-y-0 left-[10px] w-px bg-white/25 pointer-events-none" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-16 text-center">
                      <h1 className="text-2xl md:text-4xl font-serif font-bold mb-2 text-white drop-shadow-md">{title}</h1>
                      <p className="text-base md:text-lg font-serif italic text-white/85">By Diego Danner</p>
                    </div>
                  </div>
                )}
                {sheet.front && <Page page={sheet.front} onWordClick={onWordClick} isLeftPage={false} glossary={glossary} displayType={sheet.frontType} highlightChar={highlight && pages[highlight.pageIndex]?.id === sheet.front.id ? highlight.char : null} />}
              </div>

              <div
                className={`absolute inset-0 w-full h-full rounded-l-md pointer-events-auto shadow-[1px_0_2px_rgba(0,0,0,0.1)] overflow-hidden ${sheet.isBackCover ? 'bg-[#2b3d4f]' : 'bg-[#fdfbf7] dark:bg-[#121a28]'}`}
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="absolute inset-0 bg-gradient-to-l from-black/5 to-transparent w-8 right-0 pointer-events-none" />
                {sheet.isBackCover && !sheet.back && (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8">
                    <p className="text-gray-400 dark:text-[#a5abbb] font-serif italic text-xl">The End</p>
                    <div className="w-16 h-1 mt-4 bg-[#d7ccc8]/30 rounded-full" />
                    <button
                      onClick={(e) => { e.stopPropagation(); setCurrentSheet(0); }}
                      className="mt-8 px-6 py-3 rounded-full bg-[#6cb2ff] text-[#002442] font-bold shadow-lg shadow-[#6cb2ff]/20 hover:bg-[#58a2f0] transition-all"
                    >
                      ↩ Back to the beginning
                    </button>
                  </div>
                )}
                {sheet.back && <Page page={sheet.back} onWordClick={onWordClick} isLeftPage={true} glossary={glossary} displayType={sheet.backType} />}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
