import { useEffect, useState } from 'react';
import { Calendar, Menu, Moon, Volume2, VolumeX, X } from 'lucide-react';
import { THEME_PALETTES, type ProfileInfo, type ThemeId } from '../data/portfolioData';

interface HeaderProps {
  profile: ProfileInfo;
  theme: ThemeId;
  onThemeChange: (next: ThemeId) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenOfficeHours: () => void;
}

const NAV_ITEMS = [
  { label: 'Profile', href: '#appointment' },
  { label: 'Syllabus', href: '#courses' },
  { label: 'Campus', href: '#archive' },
  { label: 'Honors', href: '#honors' },
];

export function Header({
  profile,
  theme,
  onThemeChange,
  soundEnabled,
  onToggleSound,
  onOpenOfficeHours,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-[var(--border-hairline)] bg-[var(--surface)]/95 backdrop-blur-md'
          : 'border-[var(--hero-border)] bg-[var(--hero-bg)] text-[var(--hero-ink)]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand monogram + active faculty */}
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <span
            className={`font-mono-tabular flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-xs font-semibold tracking-tight transition-colors ${
              scrolled
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'bg-[var(--hero-ink)] text-[var(--hero-bg)]'
            }`}
          >
            DYP
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span
              className={`truncate text-sm font-semibold tracking-tight ${
                scrolled ? 'text-[var(--ink)]' : 'text-[var(--hero-ink)]'
              }`}
            >
              {profile.shortName}
            </span>
            <span
              className={`font-mono-tabular hidden truncate text-[10px] tracking-[0.08em] uppercase sm:block ${
                scrolled ? 'text-[var(--ink-muted)]' : 'text-[var(--hero-muted)]'
              }`}
            >
              DYPCOEI · Varale
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium whitespace-nowrap transition-colors ${
                scrolled
                  ? 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  : 'text-[var(--hero-muted)] hover:text-[var(--hero-ink)]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right utility cluster */}
        <div className="flex items-center gap-2.5">
          {/* Compact 5-theme swatch selector */}
          <div
            role="group"
            aria-label="Color background theme"
            className={`hidden items-center gap-1 rounded-full border p-1 sm:inline-flex ${
              scrolled
                ? 'border-[var(--border-hairline)] bg-[var(--canvas)]'
                : 'border-[var(--hero-border)] bg-[var(--hero-surface)]'
            }`}
          >
            {THEME_PALETTES.map((palette) => {
              const active = theme === palette.id;
              const isDark = palette.id === 'dark';
              return (
                <button
                  key={palette.id}
                  type="button"
                  aria-pressed={active}
                  aria-label={`${palette.label} background theme`}
                  title={`${palette.label} theme`}
                  onClick={() => onThemeChange(palette.id)}
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${
                    active ? 'scale-110 ring-2 ring-[var(--accent)]' : 'opacity-80 hover:opacity-100'
                  } ${scrolled ? 'bg-[var(--surface-elevated)]' : 'bg-white/15'}`}
                >
                  {isDark ? (
                    <Moon
                      className={`h-3 w-3 ${scrolled ? 'text-[var(--ink)]' : 'text-white'}`}
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-3.5 rounded-full border border-black/15"
                      style={{ backgroundColor: palette.swatch }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute interface sounds' : 'Enable interface sounds'}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors cursor-pointer ${
              scrolled
                ? 'border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--accent)]'
                : 'border-[var(--hero-border)] bg-[var(--hero-surface)] text-[var(--hero-ink)] hover:bg-white/15'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenOfficeHours}
            className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer sm:px-4 sm:text-sm ${
              scrolled
                ? 'bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]'
                : 'bg-[var(--hero-ink)] text-[var(--hero-bg)] hover:opacity-90'
            }`}
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book Slot</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border md:hidden cursor-pointer ${
              scrolled
                ? 'border-[var(--border-hairline)] text-[var(--ink)]'
                : 'border-[var(--hero-border)] text-[var(--hero-ink)]'
            }`}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Thin reading progress bar */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className={`h-full transition-[width] duration-150 ${
            scrolled ? 'bg-[var(--accent)]' : 'bg-[var(--hero-accent)]'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--surface)] px-5 py-4 text-[var(--ink)] md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--accent-soft)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 border-t border-[var(--border-hairline)] pt-4">
            <p className="font-mono-tabular mb-2 text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
              Background Theme
            </p>
            <div className="flex flex-wrap gap-1.5">
              {THEME_PALETTES.map((palette) => {
                const active = theme === palette.id;
                const isDark = palette.id === 'dark';
                return (
                  <button
                    key={palette.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onThemeChange(palette.id)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {isDark ? (
                      <Moon className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-black/15"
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
      )}
    </header>
  );
}
