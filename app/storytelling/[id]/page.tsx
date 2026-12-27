'use client';

import { useState, use, useEffect, useRef, useCallback } from 'react';
import { speakExpressive, stopSpeaking } from '@/lib/speak';
import { BookA, ArrowLeft, Play, Square, Volume2 } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Book from '@/components/storytelling/Book';
import WordModal from '@/components/storytelling/WordModal';
import GlossaryModal from '@/components/storytelling/GlossaryModal';
import { stories } from '@/lib/stories';
import { notFound } from 'next/navigation';

export default function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const story = stories.find(s => s.id === id);

  const [activeWordId, setActiveWordId] = useState<string | null>(null);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [sheetRequest, setSheetRequest] = useState<{ sheet: number; nonce: number } | null>(null);
  const readingRef = useRef(false);

  const readPage = useCallback((pageIndex: number) => {
    if (!story || !readingRef.current) return;
    if (pageIndex >= story.pages.length) {
      readingRef.current = false;
      setIsSpeaking(false);
      setSheetRequest({ sheet: story.pages.length + 1, nonce: Date.now() });
      return;
    }
    setSheetRequest({ sheet: pageIndex + 1, nonce: Date.now() });
    // Give the page a moment to turn before starting to read it.
    setTimeout(() => {
      if (!readingRef.current) return;
      speakExpressive(story.pages[pageIndex].rawText, () => {
        if (!readingRef.current) return;
        setTimeout(() => readPage(pageIndex + 1), 900);
      });
    }, 1000);
  }, [story]);

  const toggleRead = () => {
    if (isSpeaking) {
      readingRef.current = false;
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    if (!story) return;
    readingRef.current = true;
    setIsSpeaking(true);
    readPage(0);
  };

  useEffect(() => () => { readingRef.current = false; stopSpeaking(); }, []);

  if (!story) {
    return notFound();
  }

  return (
    <div className="min-h-screen bg-[#f4f1ea] dark:bg-[#080e1a] transition-colors duration-300">
      <Navbar />

      <main className="pt-20 pb-4 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col items-center gap-3">
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/storytelling"
            className="flex items-center gap-1.5 text-gray-600 dark:text-[#a5abbb] hover:text-[#6cb2ff] transition-colors font-medium text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Library
          </Link>

          <div className="text-center order-first w-full sm:order-none sm:w-auto">
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-[#e5ebfc] font-headline leading-tight">
              {story.title}
            </h1>
            <p className="text-xs text-gray-500 dark:text-[#a5abbb]">By {story.author}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleRead}
              className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-sm hover:shadow-md transition-all font-bold text-sm ${isSpeaking ? 'bg-red-500 text-white' : 'bg-[#6cb2ff] text-[#002442]'}`}
            >
              {isSpeaking ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isSpeaking ? 'Stop' : '📖 Read to me'}</span>
            </button>
            <button
              onClick={() => setIsGlossaryOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#121a28] text-gray-700 dark:text-[#e5ebfc] border border-gray-200 dark:border-[#424855]/20 font-bold rounded-full text-sm hover:shadow-md transition-all"
            >
              <BookA className="w-4 h-4" />
              Glossary
            </button>
          </div>
        </div>

        <BookA className="w-5 h-5" />
            Open Glossary
          </button>
        </div>

        <div className="text-center space-y-2 mb-4 flex flex-col items-center">
          <button
            onClick={toggleRead}
            
            className={`mb-12 flex items-center gap-2 px-10 py-3 rounded-full shadow-sm hover:shadow-md transition-all disabled:opacity-50 font-bold ${isSpeaking ? 'bg-red-500 text-white' : 'bg-[#6cb2ff] text-[#002442]'}`}
          >
            {isSpeaking ? <Square className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            <span>{isSpeaking ? 'Stop reading' : '📖 Read the story to me'}</span>
          </button>

          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-[#e5ebfc] font-headline">
            {story.title}
          </h1>
          <p className="text-gray-500 dark:text-[#a5abbb]">By {story.author}</p>
        </div>

        <Book
          pages={story.pages}
          title={story.title}
          onWordClick={setActiveWordId}
          glossary={story.glossary}
          onTextChange={setCurrentText}
          sheetRequest={sheetRequest}
        />

        <WordModal
          wordId={activeWordId}
          onClose={() => setActiveWordId(null)}
          glossary={story.glossary}
        />

        <GlossaryModal
          isOpen={isGlossaryOpen}
          onClose={() => setIsGlossaryOpen(false)}
          onWordClick={setActiveWordId}
          glossary={story.glossary}
        />
      </main>
    </div>
  );
}
