import { ArrowUpRight, Compass, Moon, Volume2, VolumeX } from 'lucide-react';
import { THEME_PALETTES, type ProfileInfo, type ThemeId } from '../data/portfolioData';

interface FooterProps {
  profile: ProfileInfo;
  theme: ThemeId;
  onThemeChange: (next: ThemeId) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenOfficeHours: () => void;
}

export function Footer({
  profile,
  theme,
  onThemeChange,
  soundEnabled,
  onToggleSound,
  onOpenOfficeHours,
}: FooterProps) {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--band-footer)] py-14 transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_auto]">
          <div>
            <p className="font-display text-2xl font-medium tracking-tight text-[var(--ink)]">
              {profile.name}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
              {profile.designation} · {profile.department} · {profile.location}
            </p>
            <p className="mt-2 text-xs text-[var(--ink-muted)]">
              {profile.cabin}, DYPCOEI, Varale
            </p>
          </div>

          <div className="flex flex-wrap content-start gap-x-6 gap-y-3 text-sm font-medium text-[var(--ink-muted)]">
            <a href="#faculty" className="transition-colors hover:text-[var(--ink)]">
              Faculty
            </a>
            <a href="#appointment" className="transition-colors hover:text-[var(--ink)]">
              Appointment
            </a>
            <a href="#courses" className="transition-colors hover:text-[var(--ink)]">
              Courses
            </a>
            <a href="#archive" className="transition-colors hover:text-[var(--ink)]">
              Archive
            </a>
            <a href="#honors" className="transition-colors hover:text-[var(--ink)]">
              Honors
            </a>
            <button
              type="button"
              onClick={onOpenOfficeHours}
              className="transition-colors hover:text-[var(--ink)] cursor-pointer"
            >
              Office Hours
            </button>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              Color Background &amp; Sound
            </span>
            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute interface sounds' : 'Enable interface sounds'}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--accent-soft)] px-3 text-xs font-medium text-[var(--ink)] whitespace-nowrap transition-colors hover:border-[var(--accent)] cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              )}
              <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
            </button>

            <div
              role="group"
              aria-label="Color background theme"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-1"
            >
              {THEME_PALETTES.map((palette) => {
                const active = theme === palette.id;
                const isDark = palette.id === 'dark';
                return (
                  <button
                    key={palette.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onThemeChange(palette.id)}
                    className={`inline-flex h-7 items-center gap-1.5 rounded-[5px] px-2 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {isDark ? (
                      <Moon className="h-3 w-3 shrink-0" aria-hidden="true" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: palette.swatch }}
                      />
                    )}
                    <span>{palette.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-[var(--border-hairline)] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--ink-muted)]">
            © 2026 {profile.name} · DYPCOEI · Varale
          </p>

          <a
            href="https://dypcoeiincubationcentre.com/index.html"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Designed by Incubation Centre DYPCOEI (opens in a new tab)"
            className="sheen-card group relative inline-flex w-fit items-center gap-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)]/85 px-4 py-2.5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/60 hover:bg-[var(--surface-elevated)] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {/* Miniature orbital emblem echoing the hero and institutional seals */}
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center">
              <svg
                viewBox="0 0 40 40"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="20"
                  cy="20"
                  r="18"
                  fill="none"
                  stroke="var(--ring-faint)"
                  strokeWidth="1"
                />
                <g className="orbit-cw">
                  <circle
                    cx="20"
                    cy="20"
                    r="15.5"
                    fill="none"
                    stroke="var(--ring-line)"
                    strokeWidth="1"
                    strokeDasharray="2 4"
                  />
                  <circle cx="35.5" cy="20" r="1.6" fill="var(--accent)" />
                </g>
                <g className="orbit-sweep-arc">
                  <circle
                    cx="20"
                    cy="20"
                    r="13"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeDasharray="16 70"
                  />
                </g>
              </svg>
              <Compass
                className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-500 ease-out group-hover:rotate-45"
                aria-hidden="true"
              />
            </span>

            <span className="flex flex-col leading-tight">
              <span className="font-mono-tabular text-[10px] font-medium tracking-[0.12em] text-[var(--ink-muted)] uppercase transition-colors group-hover:text-[var(--accent)]">
                Designed by
              </span>
              <span className="font-display relative mt-0.5 text-[15px] font-medium tracking-tight text-[var(--ink)]">
                Incubation Centre{' '}
                <span className="italic text-[var(--accent)]">DYPCOEI</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </span>
            </span>

            <span className="ml-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--accent-soft)] text-[var(--accent)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </a>

          <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">{profile.email}</p>
        </div>
      </div>
    </footer>
  );
}
