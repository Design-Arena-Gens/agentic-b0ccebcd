import type { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <article className="card-surface glow-ring flex flex-col gap-4 p-6">
      <div className="text-3xl text-teal-300">{icon}</div>
      <h3 className="text-xl font-semibold text-slate-50">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-300">{description}</p>
    </article>
  );
}
