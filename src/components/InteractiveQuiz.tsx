'use client';

import { useMemo, useState } from 'react';

type QuizItem = {
  prompt: string;
  options: string[];
  answer: number;
  hint: string;
};

const QUIZ_BANK: QuizItem[] = [
  {
    prompt: 'Where is the articulation point for the letter غ؟',
    options: ['At the lips', 'At the uvula / soft palate', 'At the teeth'],
    answer: 1,
    hint: 'The sound resonates deep in the throat, just before the uvula.'
  },
  {
    prompt: 'Which English phoneme is closest to غ؟',
    options: ['The "r" in "ring"', 'The French "r" in "rouge"', 'The "g" in "go"'],
    answer: 1,
    hint: 'Most learners model it after a voiced velar/uvular fricative.'
  },
  {
    prompt: 'How does غ behave with the sukoon (ْ)?',
    options: [
      'It becomes silent',
      'It stays voiced but short, without an added vowel',
      'It turns into ق'
    ],
    answer: 1,
    hint: 'Maintains voicing yet releases quickly.'
  }
];

function shuffle<T>(list: T[]): T[] {
  return list
    .map((item) => ({ key: Math.random(), item }))
    .sort((a, b) => a.key - b.key)
    .map(({ item }) => item);
}

export function InteractiveQuiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const quizDeck = useMemo(() => shuffle(QUIZ_BANK), []);
  const current = quizDeck[index % quizDeck.length];

  const handleSelect = (optionIndex: number) => {
    if (status === 'correct') return;
    setSelected(optionIndex);
    setStatus(optionIndex === current.answer ? 'correct' : 'wrong');
  };

  const handleNext = () => {
    setStatus('idle');
    setSelected(null);
    setIndex((prev) => prev + 1);
  };

  return (
    <section className="card-surface space-y-6 p-6">
      <header className="flex flex-col gap-2">
        <p className="badge w-fit">Mini quiz</p>
        <h2 className="section-heading">Test your intuition</h2>
        <p className="text-sm text-slate-300">
          Strengthen your grasp of articulation and context through quick reflective checks.
        </p>
      </header>
      <div className="space-y-4">
        <p className="text-lg font-semibold text-slate-100">{current.prompt}</p>
        <div className="grid gap-3">
          {current.options.map((option, i) => {
            const isCorrect = status === 'correct' && i === current.answer;
            const isWrong = status === 'wrong' && i === selected && i !== current.answer;
            return (
              <button
                key={option}
                type="button"
                className="quiz-option"
                data-correct={isCorrect}
                data-status={isWrong ? 'wrong' : undefined}
                onClick={() => handleSelect(i)}
              >
                {option}
              </button>
            );
          })}
        </div>
        <p className="text-sm text-slate-300">{status === 'wrong' ? current.hint : '\u00A0'}</p>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-400">
          Question {index % quizDeck.length + 1} of {quizDeck.length}
        </span>
        <button
          type="button"
          className="rounded-full bg-teal-400/90 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
          onClick={handleNext}
        >
          Next prompt
        </button>
      </div>
    </section>
  );
}
