import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { CourseItem } from '../data/portfolioData';
import { playChime } from '../utils/sound';

interface CoursesSectionProps {
  facultyId: string;
  courses: CourseItem[];
  soundEnabled: boolean;
}

const ROMAN = ['i.', 'ii.', 'iii.', 'iv.'];

export function CoursesSection({ facultyId, courses, soundEnabled }: CoursesSectionProps) {
  const [selectedId, setSelectedId] = useState(courses[0]?.id ?? '');
  const [barWidth, setBarWidth] = useState(0);

  useEffect(() => {
    setSelectedId(courses[0]?.id ?? '');
  }, [facultyId, courses]);

  const activeCourse = courses.find((c) => c.id === selectedId) ?? courses[0];

  useEffect(() => {
    if (!activeCourse) return;
    setBarWidth(0);
    const id = requestAnimationFrame(() => {
      setBarWidth(activeCourse.clarityIndex);
    });
    return () => cancelAnimationFrame(id);
  }, [activeCourse]);

  if (!activeCourse) return null;

  return (
    <section
      id="courses"
      className="scroll-mt-20 border-b border-[var(--border-hairline)] bg-[var(--band-courses)] py-20 transition-colors duration-300 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
              02 · Core Syllabus
            </p>
            <h2 className="font-display mt-3 text-balance text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-[var(--ink)]">
              Courses &amp; Outcome Ledger
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[var(--ink-muted)] sm:text-right">
            Select a course row to inspect its syllabus modules, pass rate, and clarity score.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Course Selector List */}
          <div
            role="tablist"
            aria-label="Choose core course"
            className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:col-span-5"
          >
            {courses.map((course) => {
              const selected = course.id === activeCourse.id;
              return (
                <button
                  key={course.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setSelectedId(course.id);
                    playChime(soundEnabled, course.chimeFreq);
                  }}
                  className={`group flex w-full items-center justify-between gap-4 border-l-4 py-5 pr-3 pl-5 text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-[var(--accent)] bg-[var(--surface-elevated)]'
                      : 'border-transparent hover:bg-[var(--surface)]/60'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-mono-tabular text-[11px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      {course.index} · {course.code} · {course.term}
                    </p>
                    <h3
                      className={`font-display mt-1 text-lg font-semibold tracking-tight ${
                        selected ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                      }`}
                    >
                      {course.title}
                    </h3>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="font-mono-tabular text-sm font-semibold text-[var(--ink)]">
                      {course.passRate}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform ${
                        selected
                          ? 'translate-x-0.5 text-[var(--accent)]'
                          : 'text-[var(--ink-muted)] group-hover:translate-x-0.5'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Syllabus Dossier Panel */}
          <div
            role="tabpanel"
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-7 shadow-sm sm:p-10 lg:col-span-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <span className="font-mono-tabular text-xs font-medium tracking-[0.1em] text-[var(--accent)] uppercase">
                {activeCourse.code} · {activeCourse.highlight}
              </span>
              <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                {activeCourse.term}
              </span>
            </div>

            <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
              {activeCourse.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
              {activeCourse.description}
            </p>

            {/* Horizontal Precision Metrics */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[var(--border-hairline)] py-6 sm:grid-cols-2">
              <div>
                <div className="flex items-baseline justify-between text-xs font-medium">
                  <span className="font-mono-tabular tracking-wider text-[var(--ink-muted)] uppercase">
                    Clarity Index
                  </span>
                  <span className="font-mono-tabular text-lg font-semibold text-[var(--accent)]">
                    {activeCourse.clarityIndex}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={activeCourse.clarityIndex}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${activeCourse.title} clarity index ${activeCourse.clarityIndex} percent`}
                  className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--accent-soft)]"
                >
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-700 ease-out"
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between sm:border-l sm:border-[var(--border-hairline)] sm:pl-6">
                <span className="font-mono-tabular text-xs tracking-wider text-[var(--ink-muted)] uppercase">
                  Cohort Pass Rate
                </span>
                <span className="font-display font-mono-tabular mt-1 text-3xl font-semibold text-[var(--ink)]">
                  {activeCourse.passRate}
                </span>
              </div>
            </div>

            {/* Numbered Syllabus Modules */}
            <div className="mt-7">
              <p className="font-mono-tabular mb-3 text-[11px] font-medium tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                Key Focus Modules
              </p>
              <ol className="divide-y divide-[var(--border-hairline)]">
                {activeCourse.topics.map((topic, i) => (
                  <li key={topic} className="flex items-baseline gap-4 py-3 text-sm">
                    <span className="font-serif-accent w-6 shrink-0 text-base text-[var(--accent)] italic">
                      {ROMAN[i] ?? `${i + 1}.`}
                    </span>
                    <span className="font-medium text-[var(--ink)]">{topic}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
