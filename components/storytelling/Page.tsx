'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { PageData, GlossaryWord } from '@/lib/stories';
import InteractiveWord from './InteractiveWord';

interface PageProps {
  page: PageData;
  onWordClick: (id: string) => void;
  isLeftPage?: boolean;
  glossary: Record<string, GlossaryWord>;
  displayType?: 'image' | 'text';
  highlightChar?: number | null;
}

export default function Page({ page, onWordClick, isLeftPage, glossary, displayType, highlightChar }: PageProps) {
  const isImageOnly = displayType === 'image';
  const boxRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // Grow the type until it fills the page like a printed book — as large
  // as possible without ever needing a scrollbar.
  useEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return;
    const fit = () => {
      const availH = box.clientHeight;
      const availW = box.clientWidth;
      if (!availH || !availW) return;
      let lo = 10, hi = 64, best = 10;
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        text.style.fontSize = `${mid}px`;
        if (text.scrollHeight <= availH && text.scrollWidth <= availW) {
          best = mid;
          lo = mid + 1;
        } else {
          hi = mid - 1;
        }
      }
      text.style.fontSize = `${best}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [page.id, isImageOnly]);

  return (
    <div className="w-full h-full flex flex-col bg-[#fdfbf7] dark:bg-[#121a28]">
      {isImageOnly ? (
        <div className="relative w-full h-full">
          <Image
            src={page.imageUrl}
            alt={page.imageAlt || "Story Illustration"}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      ) : (
        <div className="flex-1 p-5 sm:p-7 md:p-9 flex flex-col justify-center overflow-hidden">
          <div ref={boxRef} className="w-full h-full flex items-center">
            <div
              ref={textRef}
              className="w-full leading-[1.55] font-serif text-gray-800 dark:text-[#e5ebfc]"
              style={{ fontSize: 20 }}
            >
              {(() => {
                let offset = 0;
                return page.content.flatMap((segment: any, idx: number) => {
                  if (segment.wordId) {
                    const start = offset; offset += segment.text.length;
                    return [<InteractiveWord key={idx} word={segment.text} glossaryKey={segment.wordId} onWordClick={onWordClick} highlighted={highlightChar != null && highlightChar >= start && highlightChar < start + segment.text.length} />];
                  }
                  return segment.text.split(/(\s+)/).map((tok: string, j: number) => {
                    const start = offset; offset += tok.length;
                    if (!tok.trim()) return <span key={`${idx}-${j}`}>{tok}</span>;
                    return <InteractiveWord key={`${idx}-${j}`} word={tok} onWordClick={onWordClick} highlighted={highlightChar != null && highlightChar >= start && highlightChar < start + tok.length} />;
                  });
                });
              })()}
            </div>
          </div>
          <div className={`absolute bottom-4 ${isLeftPage ? 'left-6' : 'right-6'} text-gray-400 font-serif text-sm`}>
            {page.id}
          </div>
        </div>
      )}
    </div>
  );
}
