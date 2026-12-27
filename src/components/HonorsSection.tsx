import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, BookOpen, GraduationCap, Star, X } from 'lucide-react';
import type { HonorItem } from '../data/portfolioData';
import { playSoftTick } from '../utils/sound';

interface HonorsSectionProps {
  honors: HonorItem[];
  soundEnabled: boolean;
}

function HonorIcon({ icon }: { icon: HonorItem['icon'] }) {
  switch (icon) {
    case 'star':
      return <Star className="h-4 w-4" aria-hidden="true" />;
    case 'book':
      return <BookOpen className="h-4 w-4" aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Award className="h-4 w-4" aria-hidden="true" />;
  }
}

export function HonorsSection({ honors, soundEnabled }: HonorsSectionProps) {
  const [selectedHonor, setSelectedHonor] = useState<HonorItem | null>(null);

  useEffect(() => {
    setSelectedHonor(null);
  }, [honors]);

  useEffect(() => {
    if (!selectedHonor) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedHonor(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedHonor]);

  return (
    <section
      id="honors"
      className="scroll-mt-20 bg-[var(--honors-bg)] py-20 text-[var(--honors-ink)] transition-colors duration-300 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-[var(--hero-accent)] uppercase">
              04 · Recognition &amp; Honors
            </p>
            <h2 className="font-display mt-3 text-balance text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-[var(--honors-ink)]">
              Distinctions Earned Across Cohorts
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--honors-muted)] lg:col-span-5 lg:justify-self-end lg:text-right">
            Select any honor row to inspect its formal citation and awarding committee.
          </p>
        </div>

        {/* Full-Width Editorial Ledger Rows */}
        <div className="divide-y divide-[var(--honors-border)] border-y border-[var(--honors-border)]">
          {honors.map((honor) => (
            <button
              key={honor.id}
              type="button"
              onClick={() => {
                setSelectedHonor(honor);
                playSoftTick(soundEnabled);
              }}
              aria-label={`Inspect honor certificate: ${honor.title}`}
              className="group grid w-full grid-cols-1 gap-4 px-2 py-7 text-left transition-colors hover:bg-white/[0.04] sm:px-4 lg:grid-cols-12 lg:items-center lg:gap-6 cursor-pointer"
            >
              <div className="flex items-center gap-3 lg:col-span-2">
                <span className="font-mono-tabular text-sm text-[var(--hero-accent)]">
                  {honor.index}
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--honors-border)] bg-white/[0.05] text-[var(--hero-accent)]">
                  <HonorIcon icon={honor.icon} />
                </span>
                <span className="font-mono-tabular text-xs text-[var(--honors-muted)]">
                  {honor.year}
                </span>
              </div>

              <div className="lg:col-span-5">
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--honors-ink)] transition-colors group-hover:text-[var(--hero-accent)] sm:text-2xl">
                  {honor.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--honors-muted)]">
                  {honor.description}
                </p>
              </div>

              <div className="lg:col-span-3">
                <p className="font-mono-tabular text-sm font-semibold text-[var(--honors-ink)]">
                  {honor.metric}
                </p>
                <p className="mt-0.5 text-xs text-[var(--honors-muted)]">{honor.issuer}</p>
              </div>

              <div className="flex items-center lg:col-span-2 lg:justify-end">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--honors-border)] px-3.5 py-2 text-xs font-semibold text-[var(--honors-ink)] transition-colors group-hover:border-[var(--hero-accent)] group-hover:bg-[var(--hero-accent)] group-hover:text-[#0b1713]">
                  <span>Citation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Certificate Citation Modal */}
      {selectedHonor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedHonor.title} citation`}
          onClick={() => setSelectedHonor(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-7 text-[var(--ink)] shadow-2xl sm:p-9"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <div>
                <p className="font-mono-tabular text-xs font-medium tracking-[0.1em] text-[var(--accent)] uppercase">
                  {selectedHonor.category} · {selectedHonor.year}
                </p>
                <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[var(--ink)]">
                  {selectedHonor.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHonor(null)}
                aria-label="Close citation dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--ink)] hover:bg-[var(--accent-soft)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[var(--ink-muted)]">
              {selectedHonor.description}
            </p>

            <dl className="mt-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {selectedHonor.citation.map((row) => (
                <div
                  key={row.term}
                  className="grid grid-cols-1 gap-1 py-3.5 text-sm sm:grid-cols-[170px_1fr]"
                >
                  <dt className="font-mono-tabular text-xs text-[var(--ink-muted)] uppercase">
                    {row.term}
                  </dt>
                  <dd className="font-medium text-[var(--ink)]">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </section>
  );
}
