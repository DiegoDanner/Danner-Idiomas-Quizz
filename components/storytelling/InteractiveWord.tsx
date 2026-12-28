'use client';

import { GlossaryWord } from '@/lib/stories';

interface InteractiveWordProps {
  word: string;
  glossaryKey?: string;
  onWordClick: (id: string) => void;
  highlighted?: boolean;
}

export default function InteractiveWord({ word, glossaryKey, onWordClick, highlighted }: InteractiveWordProps) {
  const hl = highlighted ? 'bg-[#ffeb3b] text-[#1a1a1a] rounded-[3px] px-[2px] -mx-[2px]' : '';
  if (!glossaryKey) return <span className={hl}>{word}</span>;

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onWordClick(glossaryKey);
      }}
      className={`inline-block mx-0.5 px-0.5 rounded-sm border-b-2 border-amber-400/50 transition-colors cursor-pointer ${highlighted ? 'bg-[#ffeb3b] text-[#1a1a1a]' : 'bg-amber-100/50 dark:bg-amber-900/30 hover:bg-amber-200/50 dark:hover:bg-amber-800/50'}`}
    >
      {word}
    </button>
  );
}
