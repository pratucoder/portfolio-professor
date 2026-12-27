import { useState } from 'react';
import { MapPin } from 'lucide-react';
import type { FacultyProfile } from '../data/portfolioData';
import { playSoftTick } from '../utils/sound';

interface AppointmentSectionProps {
  faculty: FacultyProfile;
  soundEnabled: boolean;
}

export function AppointmentSection({ faculty, soundEnabled }: AppointmentSectionProps) {
  const [activeTabId, setActiveTabId] = useState<'role' | 'duties' | 'department'>('role');
  const { appointmentTabs, profile } = faculty;
  const currentTab = appointmentTabs.find((t) => t.id === activeTabId) ?? appointmentTabs[0];

  return (
    <section
      id="appointment"
      className="scroll-mt-20 border-b border-[var(--border-hairline)] bg-[var(--band-appointment)] py-20 transition-colors duration-300 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Sidebar */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
                01 · Academic Profile
              </p>

              <h2 className="font-serif-accent mt-4 text-3xl leading-[1.15] font-normal tracking-tight text-[var(--ink)] italic sm:text-4xl">
                {profile.institution}
              </h2>

              <p className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--ink-muted)]">
                <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{profile.location}</span>
              </p>

              <div
                role="tablist"
                aria-label="Inspect appointment and duties at DYPCOEI"
                className="mt-8 flex flex-row flex-wrap gap-2 lg:flex-col lg:items-stretch"
              >
                {appointmentTabs.map((tab, idx) => {
                  const selected = tab.id === currentTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveTabId(tab.id);
                        playSoftTick(soundEnabled);
                      }}
                      className={`flex items-center justify-between gap-4 border-l-2 px-4 py-3 text-left text-sm font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'border-[var(--accent)] bg-[var(--surface-elevated)] text-[var(--ink)]'
                          : 'border-[var(--border-hairline)] text-[var(--ink-muted)] hover:border-[var(--accent)]/60 hover:text-[var(--ink)]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span className="font-mono-tabular text-[11px] opacity-60">0{idx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Open Ruled Specification Ledger */}
          <div className="lg:col-span-8">
            <div role="tabpanel" className="border-t border-[var(--ink)]/20 pt-8">
              <p className="font-mono-tabular text-xs font-medium tracking-[0.1em] text-[var(--accent)] uppercase">
                {faculty.sealSubtitle}
              </p>
              <h3 className="font-display mt-3 text-balance text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
                {currentTab.heading}
              </h3>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
                {currentTab.description}
              </p>

              <dl className="mt-12 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {currentTab.details.map((item) => (
                  <div
                    key={item.term}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[200px_1fr] sm:items-baseline"
                  >
                    <dt className="font-mono-tabular text-xs font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      {item.term}
                    </dt>
                    <dd className="font-display text-lg font-medium text-[var(--ink)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
