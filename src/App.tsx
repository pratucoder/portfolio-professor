import { useEffect, useState } from 'react';
import { AppointmentSection } from './components/AppointmentSection';
import { ArchiveSection } from './components/ArchiveSection';
import { CoursesSection } from './components/CoursesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HonorsSection } from './components/HonorsSection';
import { OfficeHoursModal } from './components/OfficeHoursModal';
import { FACULTY_PROFILES, THEME_PALETTES, type ThemeId } from './data/portfolioData';
import type { SavedBooking } from './utils/portfolio';
import { playSoftTick } from './utils/sound';

const THEME_STORAGE_KEY = 'dypcoei_portfolio_theme';
const SOUND_STORAGE_KEY = 'meera_portfolio_sound';
const BOOKINGS_STORAGE_KEY = 'meera_portfolio_bookings';

const ACTIVE_FACULTY = FACULTY_PROFILES[0];

function readInitialTheme(): ThemeId {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (THEME_PALETTES.some((p) => p.id === stored)) {
      return stored as ThemeId;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'sage';
}

function readInitialSound(): boolean {
  try {
    const stored = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (stored === 'true') return true;
    if (stored === 'false') return false;
  } catch {
    // Ignore storage access errors
  }
  return false;
}

function readInitialBookings(): SavedBooking[] {
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(readInitialTheme);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(readInitialSound);
  const [officeHoursOpen, setOfficeHoursOpen] = useState(false);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(readInitialBookings);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, String(soundEnabled));
    } catch {
      // Ignore storage access errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage access errors
    }
  }, [savedBookings]);

  const handleThemeChange = (next: ThemeId) => {
    setTheme(next);
    playSoftTick(soundEnabled);
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playSoftTick(true);
      }
      return next;
    });
  };

  const handleSaveBooking = (booking: SavedBooking) => {
    setSavedBookings((prev) => [booking, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-250">
      <Header
        profile={ACTIVE_FACULTY.profile}
        theme={theme}
        onThemeChange={handleThemeChange}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenOfficeHours={() => setOfficeHoursOpen(true)}
      />

      <main>
        <HeroSection
          faculty={ACTIVE_FACULTY}
          onOpenOfficeHours={() => setOfficeHoursOpen(true)}
        />
        <AppointmentSection faculty={ACTIVE_FACULTY} soundEnabled={soundEnabled} />
        <CoursesSection
          facultyId={ACTIVE_FACULTY.id}
          courses={ACTIVE_FACULTY.courses}
          soundEnabled={soundEnabled}
        />
        <ArchiveSection soundEnabled={soundEnabled} />
        <HonorsSection honors={ACTIVE_FACULTY.honors} soundEnabled={soundEnabled} />
      </main>

      <Footer
        profile={ACTIVE_FACULTY.profile}
        theme={theme}
        onThemeChange={handleThemeChange}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenOfficeHours={() => setOfficeHoursOpen(true)}
      />

      <OfficeHoursModal
        open={officeHoursOpen}
        faculty={ACTIVE_FACULTY}
        soundEnabled={soundEnabled}
        savedBookings={savedBookings}
        onSaveBooking={handleSaveBooking}
        onClose={() => setOfficeHoursOpen(false)}
      />
    </div>
  );
}
