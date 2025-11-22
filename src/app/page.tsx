import { FeatureCard } from '@/components/FeatureCard';
import { CalligraphyGuide } from '@/components/CalligraphyGuide';
import { InteractiveQuiz } from '@/components/InteractiveQuiz';
import { WordShowcase } from '@/components/WordShowcase';
import { SparklesIcon, SpeakerWaveIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

const LETTER_FACTS = [
  {
    category: 'Arabic letter',
    value: 'غ',
    description: 'Called ghayn, representing a voiced velar-uvular fricative.'
  },
  {
    category: 'Transliteration',
    value: 'gh',
    description: 'Commonly rendered as “gh” or sometimes “ġ” in academic texts.'
  },
  {
    category: 'Phonetics',
    value: 'ʁ ~ ɣ',
    description: 'Positions between French “r” and the Arabic ق in the throat.'
  }
];

export default function Page() {
  return (
    <main className="space-y-16">
      <section className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div className="space-y-6">
          <span className="badge">Letter focus: غ</span>
          <h1 className="font-display text-4xl text-slate-50 sm:text-5xl">
            Master the resonance of <span className="text-teal-300">غ</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-300">
            Explore the layered identity of the Arabic letter غ (ghayn). Learn how it flows in handwriting,
            practice with functional vocabulary, and sharpen your ear with bite-sized pronunciation quizzes.
          </p>
          <div className="flex flex-wrap gap-4">
            {LETTER_FACTS.map((fact) => (
              <div key={fact.category} className="card-surface min-w-[180px] flex-1 space-y-1 p-4">
                <p className="text-xs uppercase tracking-wide text-teal-200/80">{fact.category}</p>
                <p className="font-display text-3xl text-slate-50" lang="ar" dir="rtl">
                  {fact.value}
                </p>
                <p className="text-xs text-slate-400">{fact.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card-surface relative overflow-hidden p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-slate-900/10 to-slate-900/70" />
          <div className="relative flex h-full flex-col items-center justify-center gap-6 text-center">
            <span className="font-display text-[7rem] leading-none text-teal-200" lang="ar" dir="rtl">
              غ
            </span>
            <p className="text-sm text-slate-300">A letter rich with history, emotion, and timbre.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <FeatureCard
          icon={<SparklesIcon className="h-10 w-10" />}
          title="Sensory articulation"
          description="Trace the origin of the sound through guided visuals and tactile imagery tailored for vocal discovery."
        />
        <FeatureCard
          icon={<SpeakerWaveIcon className="h-10 w-10" />}
          title="Mindful listening"
          description="Use minimal-pair prompts and mindful breathing cues to maintain a relaxed throat while voicing."
        />
        <FeatureCard
          icon={<GlobeAltIcon className="h-10 w-10" />}
          title="Dialect snapshots"
          description="See how غ bends across Moroccan, Levantine, and Gulf Arabic without losing its core identity."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <WordShowcase />
        <InteractiveQuiz />
      </section>

      <CalligraphyGuide />
    </main>
  );
}
