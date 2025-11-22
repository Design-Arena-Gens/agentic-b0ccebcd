'use client';

import { useState } from 'react';

type WordExample = {
  arabic: string;
  transliteration: string;
  english: string;
  note: string;
};

const WORDS: WordExample[] = [
  {
    arabic: 'غَيْم',
    transliteration: 'ghaym',
    english: 'cloud',
    note: 'The letter appears at the beginning with a subtle nasal resonance.'
  },
  {
    arabic: 'فَرَاغ',
    transliteration: 'farāgh',
    english: 'void / emptiness',
    note: 'Word-final غ creates a smooth, voiced fricative release.'
  },
  {
    arabic: 'مَغْرِب',
    transliteration: 'maghrib',
    english: 'sunset / Morocco',
    note: 'In many dialects the vowel shortens, but the غ remains fully voiced.'
  }
];

export function WordShowcase() {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <section className="card-surface space-y-6 p-6">
      <header className="flex flex-col gap-1">
        <p className="badge w-fit">Vocabulary Studio</p>
        <h2 className="section-heading">Practice with living examples</h2>
        <p className="text-sm text-slate-300">
          Tap each word to reveal the transliteration and note how the letter غ adapts to its
          surroundings.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {WORDS.map((word) => {
          const isOpen = revealed[word.arabic];
          return (
            <button
              key={word.arabic}
              type="button"
              className="glow-ring word-pill flex flex-col items-start gap-1 text-right font-display text-2xl"
              onClick={() =>
                setRevealed((prev) => ({
                  ...prev,
                  [word.arabic]: !isOpen
                }))
              }
            >
              <span className="w-full text-right" lang="ar" dir="rtl">
                {word.arabic}
              </span>
              <span className="text-sm text-teal-200">{word.english}</span>
              {isOpen ? (
                <>
                  <span className="text-base text-slate-200">{word.transliteration}</span>
                  <span className="text-xs leading-relaxed text-slate-400">{word.note}</span>
                </>
              ) : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}
