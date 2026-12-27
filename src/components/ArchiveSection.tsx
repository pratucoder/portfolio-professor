import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ARCHIVE_PHOTOS } from '../data/portfolioData';
import { wrapIndex } from '../utils/portfolio';
import { playSoftTick } from '../utils/sound';

interface ArchiveSectionProps {
  soundEnabled: boolean;
}

export function ArchiveSection({ soundEnabled }: ArchiveSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const featured = ARCHIVE_PHOTOS[0];
  const sideStack = ARCHIVE_PHOTOS.slice(1, 3);
  const bottomRow = ARCHIVE_PHOTOS.slice(3, 5);

  const openPhoto = (id: string) => {
    const idx = ARCHIVE_PHOTOS.findIndex((p) => p.id === id);
    if (idx >= 0) {
      setActiveIndex(idx);
      playSoftTick(soundEnabled);
    }
  };

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const stepPhoto = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => (prev === null ? null : wrapIndex(prev, delta, ARCHIVE_PHOTOS.length)));
      playSoftTick(soundEnabled);
    },
    [soundEnabled],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowRight') stepPhoto(1);
      if (event.key === 'ArrowLeft') stepPhoto(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeLightbox, stepPhoto]);

  const activePhoto = activeIndex !== null ? ARCHIVE_PHOTOS[activeIndex] : null;

  return (
    <section
      id="archive"
      className="scroll-mt-20 border-b border-[var(--border-hairline)] bg-[var(--band-archive)] py-20 transition-colors duration-300 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
              03 · Campus &amp; Spaces
            </p>
            <h2 className="font-display mt-3 text-balance text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-[var(--ink)]">
              Architecture of Focused Study
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[var(--ink-muted)] sm:text-right">
            Click any plate to inspect the full-resolution campus photograph.
          </p>
        </div>

        {/* Asymmetric 12-Col Editorial Mosaic */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Large Featured Courtyard Plate */}
          {featured && (
            <button
              type="button"
              onClick={() => openPhoto(featured.id)}
              aria-label={`Open full view: ${featured.title}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-left transition-shadow hover:shadow-md cursor-pointer lg:col-span-8"
            >
              <div className="relative h-full min-h-[280px] w-full flex-1 overflow-hidden bg-black/10">
                {failedIds[featured.id] ? (
                  <div className="flex h-full min-h-[300px] items-center justify-center bg-[var(--accent-soft)] text-sm text-[var(--ink-muted)]">
                    {featured.title}
                  </div>
                ) : (
                  <img
                    src={featured.src}
                    alt={featured.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedIds((prev) => ({ ...prev, [featured.id]: true }))}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="flex items-start justify-between gap-4 p-6">
                <div>
                  <p className="font-mono-tabular text-[11px] font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
                    {featured.meta} · {featured.year}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-[var(--ink)]">
                    {featured.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
                    {featured.description}
                  </p>
                </div>
                <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          )}

          {/* Side Stack of 2 Studio Plates */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            {sideStack.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openPhoto(photo.id)}
                aria-label={`Open full view: ${photo.title}`}
                className="group flex flex-1 flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-left transition-shadow hover:shadow-md cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-black/10">
                  {failedIds[photo.id] ? (
                    <div className="flex h-full items-center justify-center bg-[var(--accent-soft)] text-xs text-[var(--ink-muted)]">
                      {photo.title}
                    </div>
                  ) : (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedIds((prev) => ({ ...prev, [photo.id]: true }))}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="font-mono-tabular text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      {photo.meta} · {photo.year}
                    </p>
                    <h3 className="font-display mt-1 text-base font-semibold text-[var(--ink)]">
                      {photo.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs text-[var(--ink-muted)]">{photo.location}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Bottom Pair of Wide Plates */}
          {bottomRow.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => openPhoto(photo.id)}
              aria-label={`Open full view: ${photo.title}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-left transition-shadow hover:shadow-md cursor-pointer lg:col-span-6"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-black/10">
                {failedIds[photo.id] ? (
                  <div className="flex h-full items-center justify-center bg-[var(--accent-soft)] text-sm text-[var(--ink-muted)]">
                    {photo.title}
                  </div>
                ) : (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedIds((prev) => ({ ...prev, [photo.id]: true }))}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                )}
              </div>
              <div className="flex items-start justify-between gap-4 p-5">
                <div>
                  <p className="font-mono-tabular text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                    {photo.meta} · {photo.year}
                  </p>
                  <h3 className="font-display mt-1 text-lg font-semibold text-[var(--ink)]">
                    {photo.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {photo.description}
                  </p>
                </div>
                <ArrowUpRight
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent)]"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                  {activePhoto.meta} · {activePhoto.year}
                </p>
                <h3 className="font-display truncate text-lg font-semibold text-[var(--ink)]">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photograph view"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--ink)] hover:bg-[var(--accent-soft)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative bg-black">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[62vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() => stepPhoto(-1)}
                aria-label="Previous photograph"
                className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white hover:bg-black/80 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => stepPhoto(1)}
                aria-label="Next photograph"
                className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white hover:bg-black/80 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-2 px-5 py-4 text-sm sm:flex-row sm:items-center">
              <p className="text-[var(--ink-muted)]">{activePhoto.description}</p>
              <span className="font-mono-tabular shrink-0 text-xs text-[var(--accent)]">
                {activePhoto.location}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
