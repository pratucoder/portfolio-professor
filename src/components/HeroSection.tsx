import { useEffect, useState } from 'react';
import { ArrowDownRight, Calendar, MapPin } from 'lucide-react';
import type { FacultyProfile } from '../data/portfolioData';
import { formatMetricValue } from '../utils/portfolio';

interface HeroSectionProps {
  faculty: FacultyProfile;
  onOpenOfficeHours: () => void;
}

export function HeroSection({ faculty, onOpenOfficeHours }: HeroSectionProps) {
  const [metricProgress, setMetricProgress] = useState(0);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const { profile, metrics } = faculty;

  useEffect(() => {
    setPortraitFailed(false);
  }, [profile.portraitSrc]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setMetricProgress(1);
      return;
    }

    setMetricProgress(0);
    const duration = 850;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setMetricProgress(p);
      if (p < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [faculty.id]);

  return (
    <section
      id="top"
      className="hero-grid-bg relative overflow-hidden bg-[var(--hero-bg)] text-[var(--hero-ink)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-5 pt-8 pb-0 sm:px-8 sm:pt-12">
        {/* Top Prospectus Institutional Strip */}
        <div className="flex flex-col gap-2 border-b border-[var(--hero-border)] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <span className="font-mono-tabular tracking-[0.14em] text-[var(--hero-accent)] uppercase">
              Faculty Prospectus 2026
            </span>
            <span className="hidden text-[var(--hero-muted)] sm:inline">·</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--hero-muted)]">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {profile.institution}, {profile.location}
            </span>
          </div>

          <span className="font-mono-tabular text-[11px] tracking-[0.08em] text-[var(--hero-muted)] uppercase">
            {profile.cabin}
          </span>
        </div>

        {/* Main 12-Column Asymmetric Split */}
        <div className="grid grid-cols-1 items-end gap-12 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
          {/* Left Typographic Hero Column */}
          <div className="lg:col-span-7 lg:pb-6">
            <p className="font-mono-tabular text-xs font-medium tracking-[0.12em] text-[var(--hero-accent)] uppercase">
              {profile.eyebrow}
            </p>

            <h1 className="font-display mt-5 max-w-2xl text-balance text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-[var(--hero-ink)]">
              {profile.headline}
            </h1>

            <p className="font-serif-accent mt-6 max-w-xl text-lg leading-relaxed text-[var(--hero-muted)] italic sm:text-xl">
              {profile.lead}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#courses"
                className="inline-flex h-12 items-center gap-2 rounded-md bg-[var(--hero-ink)] px-6 text-sm font-semibold text-[var(--hero-bg)] transition-transform hover:-translate-y-0.5"
              >
                <span>Explore Syllabus</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenOfficeHours}
                className="inline-flex h-12 items-center gap-2 rounded-md border border-[var(--hero-border)] bg-[var(--hero-surface)] px-6 text-sm font-semibold text-[var(--hero-ink)] transition-colors hover:bg-white/15 cursor-pointer"
              >
                <Calendar className="h-4 w-4 text-[var(--hero-accent)]" aria-hidden="true" />
                <span>Schedule Mentoring</span>
              </button>
            </div>
          </div>

          {/* Right Vertical Editorial Portrait Frame */}
          <div id="faculty" className="mx-auto w-full max-w-[420px] scroll-mt-24 lg:col-span-5 lg:max-w-none">
            <div className="relative overflow-hidden rounded-2xl border border-[var(--hero-border)] bg-black/25 shadow-2xl">
              {portraitFailed ? (
                <div className="flex aspect-[4/5] w-full items-center justify-center bg-black/30">
                  <span className="font-display text-6xl font-semibold text-[var(--hero-accent)]">
                    {profile.initials}
                  </span>
                </div>
              ) : (
                <img
                  src={profile.portraitSrc}
                  alt={profile.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              )}

              {/* Crisp editorial scrim & caption strip */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-6 pt-20 pb-6">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-white/90">
                  <span className="font-mono-tabular rounded border border-white/25 bg-white/10 px-2 py-0.5 backdrop-blur-sm">
                    {profile.badges.left}
                  </span>
                  <span className="font-mono-tabular rounded border border-white/25 bg-white/10 px-2 py-0.5 backdrop-blur-sm">
                    {profile.badges.right}
                  </span>
                </div>
                <p className="font-display mt-3 text-2xl font-semibold tracking-tight text-white">
                  {profile.name}
                </p>
                <p className="mt-1 text-xs text-white/80">
                  {profile.designation} · {profile.department}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Ruled 4-Column KPI Bar */}
        <div
          aria-label="Key academic figures"
          className="grid grid-cols-2 border-t border-[var(--hero-border)] md:grid-cols-4"
        >
          {metrics.map((metric, idx) => (
            <div
              key={metric.id}
              className={`py-7 ${idx % 2 === 1 ? 'border-l border-[var(--hero-border)] pl-5 sm:pl-8' : 'pr-4'} ${
                idx >= 2 ? 'border-t border-[var(--hero-border)] md:border-t-0 md:border-l md:pl-8' : ''
              }`}
            >
              <p className="font-display font-mono-tabular text-3xl font-semibold tracking-tight text-[var(--hero-ink)] sm:text-4xl">
                {formatMetricValue(metric.target, metricProgress, metric.decimals, metric.suffix)}
              </p>
              <p className="mt-1.5 text-xs font-medium tracking-wide text-[var(--hero-muted)]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
