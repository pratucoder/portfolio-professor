import { type FormEvent, useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Mail, MapPin, X } from 'lucide-react';
import type { FacultyProfile } from '../data/portfolioData';
import { validateBooking, type BookingErrors, type SavedBooking } from '../utils/portfolio';
import { playConfirmChord, playSoftTick } from '../utils/sound';

interface OfficeHoursModalProps {
  open: boolean;
  onClose: () => void;
  faculty: FacultyProfile;
  soundEnabled: boolean;
  savedBookings: SavedBooking[];
  onSaveBooking: (booking: SavedBooking) => void;
}

export function OfficeHoursModal({
  open,
  onClose,
  faculty,
  soundEnabled,
  savedBookings,
  onSaveBooking,
}: OfficeHoursModalProps) {
  const { profile, officeSlots, mentoringTopics } = faculty;

  const [selectedSlotId, setSelectedSlotId] = useState(officeSlots[0]?.id ?? '');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [topic, setTopic] = useState(mentoringTopics[0] ?? '');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<BookingErrors>({});
  const [confirmed, setConfirmed] = useState<SavedBooking | null>(null);

  useEffect(() => {
    setSelectedSlotId(officeSlots[0]?.id ?? '');
    setTopic(mentoringTopics[0] ?? '');
    setErrors({});
    setConfirmed(null);
  }, [faculty.id, officeSlots, mentoringTopics]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateBooking({
      fullName,
      email,
      affiliation,
      topic,
      note,
      slotId: selectedSlotId,
    });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      playSoftTick(soundEnabled);
      return;
    }

    const slot = officeSlots.find((s) => s.id === selectedSlotId) ?? officeSlots[0];
    const booking: SavedBooking = {
      id: `bk-${Date.now()}`,
      slotId: slot.id,
      fullName: fullName.trim(),
      email: email.trim(),
      affiliation: affiliation.trim(),
      topic,
      note: note.trim(),
      slotLabel: `${slot.date} · ${slot.time} (${slot.mode})`,
      createdAt: new Date().toISOString(),
      facultyId: faculty.id,
      facultyName: profile.name,
    };
    onSaveBooking(booking);
    setConfirmed(booking);
    setErrors({});
    setFullName('');
    setEmail('');
    setAffiliation('');
    setNote('');
    playConfirmChord(soundEnabled);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Schedule office hours with ${profile.name}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="grid max-h-[92vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] shadow-2xl md:grid-cols-[260px_1fr]"
      >
        {/* Left Deep Brand Column */}
        <div className="flex flex-col justify-between bg-[var(--hero-bg)] p-6 text-[var(--hero-ink)] sm:p-7">
          <div>
            <p className="font-mono-tabular text-[11px] font-medium tracking-[0.12em] text-[var(--hero-accent)] uppercase">
              Office Hours
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold leading-tight tracking-tight">
              {profile.name}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--hero-muted)]">
              {profile.designation} · {profile.department}
            </p>

            <div className="mt-6 space-y-2.5 border-t border-[var(--hero-border)] pt-5 text-xs text-[var(--hero-muted)]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--hero-accent)]" />
                <span>{profile.cabin}</span>
              </p>
              <p className="flex items-start gap-2">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--hero-accent)]" />
                <span className="break-all">{profile.email}</span>
              </p>
            </div>
          </div>

          <p className="mt-8 text-[11px] text-[var(--hero-muted)]">
            {savedBookings.length > 0
              ? `${savedBookings.length} mentoring request${savedBookings.length === 1 ? '' : 's'} saved on this browser.`
              : 'Bookings are saved locally for this demo session.'}
          </p>
        </div>

        {/* Right Booking Form */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
            <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
              Reserve a Mentoring Slot
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close office hours dialog"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--ink)] hover:bg-[var(--accent-soft)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {confirmed ? (
            <div className="py-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h4 className="font-display mt-4 text-xl font-semibold text-[var(--ink)]">
                Appointment Confirmed
              </h4>
              <p className="mt-2 text-sm text-[var(--ink-muted)]">
                Your session request with <strong>{confirmed.facultyName}</strong> has been saved for{' '}
                <strong>{confirmed.slotLabel}</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(null);
                  onClose();
                }}
                className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
              <div>
                <span className="font-mono-tabular mb-2 block text-[11px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                  Choose Time Slot
                </span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {officeSlots.map((slot) => {
                    const selected = slot.id === selectedSlotId;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => {
                          setSelectedSlotId(slot.id);
                          playSoftTick(soundEnabled);
                        }}
                        className={`rounded-lg border p-3 text-left text-xs transition-colors cursor-pointer ${
                          selected
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]'
                            : 'border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink-muted)] hover:border-[var(--accent)]/60'
                        }`}
                      >
                        <span className="flex items-center gap-1.5 font-semibold text-[var(--ink)]">
                          <Calendar className="h-3 w-3 text-[var(--accent)]" />
                          {slot.date}
                        </span>
                        <span className="mt-1 flex items-center gap-1.5">
                          <Clock className="h-3 w-3" />
                          {slot.time}
                        </span>
                        <span className="mt-0.5 block opacity-80">{slot.mode}</span>
                      </button>
                    );
                  })}
                </div>
                {errors.slotId && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.slotId}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-1 block text-xs font-medium text-[var(--ink)]"
                  >
                    Student Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rohan Patil"
                    className="h-10 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="mb-1 block text-xs font-medium text-[var(--ink)]"
                  >
                    Institutional Email
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@dypcoei.edu.in"
                    className="h-10 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-affiliation"
                    className="mb-1 block text-xs font-medium text-[var(--ink)]"
                  >
                    Branch / Year
                  </label>
                  <input
                    id="booking-affiliation"
                    type="text"
                    value={affiliation}
                    onChange={(e) => setAffiliation(e.target.value)}
                    placeholder="e.g. TE Computer · DYPCOEI"
                    className="h-10 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                  {errors.affiliation && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.affiliation}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-topic"
                    className="mb-1 block text-xs font-medium text-[var(--ink)]"
                  >
                    Discussion Topic
                  </label>
                  <select
                    id="booking-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="h-10 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  >
                    {mentoringTopics.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="mb-1 block text-xs font-medium text-[var(--ink)]"
                >
                  Brief Note <span className="text-[var(--ink-muted)]">(optional)</span>
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share a course code or question..."
                  className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 rounded-md border border-[var(--border-hairline)] px-4 text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 rounded-md bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  Confirm Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
