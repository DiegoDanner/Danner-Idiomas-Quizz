'use client';

import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speak } from '@/lib/speak';

interface TTSButtonProps {
  text: string;
  className?: string;
}

export default function TTSButton({ text, className = "" }: TTSButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(true);
    speak(text, () => setIsPlaying(false));
  };

  return (
    <button
      onClick={handleClick}
      className={`p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-[#6cb2ff] ${className}`}
      title="Listen to pronunciation"
      aria-label="Listen to pronunciation"
    >
      <Volume2 className={`w-5 h-5 ${isPlaying ? 'animate-pulse' : ''}`} />
    </button>
  );
}
