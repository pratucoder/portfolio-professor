import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { THEME_PALETTES, type FacultyProfile, type ThemeId } from '../data/portfolioData';
import { playSoftTick } from '../utils/sound';

interface FacultyDirectorySectionProps {
  facultyList: FacultyProfile[];
  activeFacultyId: string;
  soundEnabled: boolean;
  onSelectFaculty: (id: string, applyTheme?: ThemeId) => void;
}

function PosterPortrait({ faculty }: { faculty: FacultyProfile }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center bg-[var(--accent-soft)]">
        <span className="font-display text-4xl font-semibold text-[var(--accent)]">
          {faculty.profile.initials}
        </span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/10">
      <img
        src={faculty.profile.portraitSrc}
        alt={faculty.profile.portraitAlt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
      />
    </div>
  );
}

export function FacultyDirectorySection({
  facultyList,
  activeFacultyId,
  soundEnabled,
  onSelectFaculty,
}: FacultyDirectorySectionProps) {
  return (
    <section
      id="faculty"
      className="scroll-mt-20 border-b border-[var(--border-hairline)] bg-[var(--band-directory)] py-20 transition-colors duration-300 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tabular text-xs font-medium tracking-[0.12em] text-[var(--accent)] uppercase">
              Institute Directory · Demo Faculty
            </p>
            <h2 className="font-display mt-3 text-balance text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-[var(--ink)]">
              Three Departments, Distinct Academic Voices
            </h2>
          </div>
          <p className="font-serif-accent text-base leading-relaxed text-[var(--ink-muted)] italic lg:col-span-5 lg:text-right lg:text-lg">
            Select any faculty card below to load their full dossier, syllabus, honors, and signature color background.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {facultyList.map((member, idx) => {
            const active = member.id === activeFacultyId;
            const palette = THEME_PALETTES.find((p) => p.id === member.defaultTheme);
            const swatch = palette?.swatch ?? 'var(--accent)';

            return (
              <button
                key={member.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  onSelectFaculty(member.id, member.defaultTheme);
                  playSoftTick(soundEnabled);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`group flex h-full flex-col overflow-hidden rounded-xl border bg-[var(--surface-elevated)] text-left transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  active
                    ? 'border-[var(--accent)] shadow-lg ring-1 ring-[var(--accent)]/30'
                    : 'border-[var(--border-hairline)] hover:-translate-y-1 hover:shadow-md'
                }`}
              >
                {/* Signature theme color bar across top */}
                <div className="h-1.5 w-full" style={{ backgroundColor: swatch }} />

                <PosterPortrait faculty={member} />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono-tabular font-medium text-[var(--ink-muted)]">
                        0{idx + 1} · {member.profile.cabinShort}
                      </span>
                      <span className="font-mono-tabular inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--ink-muted)]">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: swatch }}
                        />
                        {palette?.label}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-semibold tracking-tight text-[var(--ink)]">
                      {member.profile.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[var(--accent)]">
                      {member.profile.designation} · {member.profile.department}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {member.specialty} · {member.experienceLabel}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs font-semibold">
                    <span className="text-[var(--ink-muted)]">{member.profile.badges.right}</span>
                    {active ? (
                      <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Active Profile
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                        Open Dossier
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
