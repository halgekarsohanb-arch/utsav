import React, { useEffect, useMemo, useState } from 'react';
import { CalendarX2, Sparkles } from 'lucide-react';
import { INITIAL_EVENTS } from './data/belagaviEvents';
import { fetchBelagaviEvents, isSupabaseConfigured } from './lib/supabase';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FilterBar } from './components/FilterBar';
import { EventCard } from './components/EventCard';
import { CrowdMapExplorer } from './components/CrowdMapExplorer';
import { ScheduleTimeline } from './components/ScheduleTimeline';
import { MediaGallerySection, VideoReelModal } from './components/MediaGallerySection';
import { InquirySection } from './components/InquirySection';
import { EventDetailModal } from './components/EventDetailModal';
import { VisitPlannerDrawer } from './components/VisitPlannerDrawer';
import { SubmitEventModal } from './components/SubmitEventModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  BOOKMARKS: 'utsav_belagavi_bookmarks_v1',
  NOTES: 'utsav_belagavi_notes_v1',
  THEME: 'utsav_belagavi_night_theme_v1'
};

export default function App() {
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [isLoadingEvents, setIsLoadingEvents] = useState(isSupabaseConfigured);

  const [bookmarkedIds, setBookmarkedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
      return raw
        ? JSON.parse(raw)
        : ['belagavi-ganeshotsav-shobha-yatra', 'aura-git-college-fest'];
    } catch {
      return ['belagavi-ganeshotsav-shobha-yatra'];
    }
  });

  const [visitNotes, setVisitNotes] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.NOTES);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [isNightTheme, setIsNightTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME) === 'true';
    } catch {
      return false;
    }
  });

  const [activeSection, setActiveSection] = useState('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('All Areas');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [videoEvent, setVideoEvent] = useState(null);
  const [inquiryEventSlug, setInquiryEventSlug] = useState('');
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setIsLoadingEvents(false);
      return undefined;
    }

    let cancelled = false;
    fetchBelagaviEvents()
      .then((dbEvents) => {
        if (!cancelled && Array.isArray(dbEvents) && dbEvents.length > 0) {
          setEvents(dbEvents);
        }
      })
      .catch(() => {
        // Keep seeded fallback if network is unreachable
      })
      .finally(() => {
        if (!cancelled) setIsLoadingEvents(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const featuredEvents = useMemo(
    () => events.filter((ev) => ev.featured).slice(0, 4),
    [events]
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarkedIds));
    } catch {
      // ignore storage errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(visitNotes));
    } catch {
      // ignore
    }
  }, [visitNotes]);

  useEffect(() => {
    document.documentElement.classList.toggle('theme-night', isNightTheme);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, String(isNightTheme));
    } catch {
      // ignore
    }
  }, [isNightTheme]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((ev) => {
      const matchesCategory = selectedCategory === 'all' || ev.category === selectedCategory;
      const matchesNeighborhood =
        selectedNeighborhood === 'All Areas' || ev.neighborhood === selectedNeighborhood;
      const matchesStatus = selectedStatus === 'all' || ev.status === selectedStatus;
      const matchesQuery =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.venueName.toLowerCase().includes(q) ||
        ev.neighborhood.toLowerCase().includes(q) ||
        ev.localTag.toLowerCase().includes(q) ||
        ev.summary.toLowerCase().includes(q);
      return matchesCategory && matchesNeighborhood && matchesStatus && matchesQuery;
    });
  }, [events, searchQuery, selectedCategory, selectedNeighborhood, selectedStatus]);

  const bookmarkedEvents = useMemo(
    () => events.filter((ev) => bookmarkedIds.includes(ev.id)),
    [events, bookmarkedIds]
  );

  const handleToggleBookmark = (eventId) => {
    setBookmarkedIds((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  };

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    const idMap = {
      explore: 'discover-events',
      schedule: 'schedule',
      map: 'crowd-map',
      media: 'media-gallery',
      inquiries: 'inquiries'
    };
    const target = document.getElementById(idMap[sectionId]);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedNeighborhood('All Areas');
    setSelectedStatus('all');
  };

  const handleInquireAboutEvent = (event) => {
    setSelectedEvent(null);
    setInquiryEventSlug(event.id);
    handleNavigate('inquiries');
  };

  return (
    <div className="page-bottom-spacer">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        savedCount={bookmarkedIds.length}
        onOpenPlanner={() => setIsPlannerOpen(true)}
        onOpenSubmit={() => setIsSubmitOpen(true)}
        isNightTheme={isNightTheme}
        onToggleTheme={() => setIsNightTheme((t) => !t)}
      />

      <main>
        <HeroSection
          featuredEvents={featuredEvents.length > 0 ? featuredEvents : events.slice(0, 3)}
          totalEvents={events.length}
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          onSelectEvent={setSelectedEvent}
          onNavigate={handleNavigate}
        />

        {/* Discovery Directory */}
        <section id="discover-events" style={{ paddingBlock: '44px 52px' }}>
          <div className="container">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 20
              }}
            >
              <div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--brand-violet-600)',
                    marginBottom: 4
                  }}
                >
                  <Sparkles size={14} />
                  Centralized Belagavi Directory
                  {isLoadingEvents ? ' · Syncing...' : ''}
                </span>
                <h2 className="font-display" style={{ margin: 0, fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>
                  Festivals, College Fests &amp; Cultural Listings
                </h2>
              </div>
            </div>

            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedNeighborhood={selectedNeighborhood}
              onNeighborhoodChange={setSelectedNeighborhood}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
              resultCount={filteredEvents.length}
              onResetFilters={handleResetFilters}
            />

            {filteredEvents.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '54px 20px',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px dashed var(--border-strong)',
                  background: 'var(--bg-card)'
                }}
              >
                <CalendarX2 size={36} color="var(--brand-violet-600)" style={{ marginInline: 'auto', marginBottom: 10 }} />
                <h3 className="font-display" style={{ margin: '0 0 6px' }}>
                  No matching Belagavi events found
                </h3>
                <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Try clearing your search or selecting “All Areas” to explore more local listings.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '9999px',
                    border: 'none',
                    background: 'var(--brand-violet-800)',
                    color: '#FFFFFF',
                    fontWeight: 700
                  }}
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="events-grid">
                {filteredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    isBookmarked={bookmarkedIds.includes(event.id)}
                    onToggleBookmark={handleToggleBookmark}
                    onSelect={setSelectedEvent}
                    onPlayVideo={setVideoEvent}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <CrowdMapExplorer events={events} onSelectEvent={setSelectedEvent} />

        <ScheduleTimeline
          events={events}
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          onSelectEvent={setSelectedEvent}
        />

        <MediaGallerySection
          events={events}
          onPlayVideo={setVideoEvent}
          onSelectEvent={setSelectedEvent}
        />

        <InquirySection events={events} preselectedEventSlug={inquiryEventSlug} />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenSubmit={() => setIsSubmitOpen(true)}
      />

      <MobileBottomNav
        activeSection={activeSection}
        onNavigate={handleNavigate}
        savedCount={bookmarkedIds.length}
        onOpenPlanner={() => setIsPlannerOpen(true)}
      />

      <EventDetailModal
        event={selectedEvent}
        isBookmarked={selectedEvent ? bookmarkedIds.includes(selectedEvent.id) : false}
        onToggleBookmark={handleToggleBookmark}
        onClose={() => setSelectedEvent(null)}
        onPlayVideo={(ev) => {
          setSelectedEvent(null);
          setVideoEvent(ev);
        }}
        onInquireAboutEvent={handleInquireAboutEvent}
      />

      <VideoReelModal event={videoEvent} onClose={() => setVideoEvent(null)} />

      <VisitPlannerDrawer
        isOpen={isPlannerOpen}
        onClose={() => setIsPlannerOpen(false)}
        bookmarkedEvents={bookmarkedEvents}
        visitNotes={visitNotes}
        onUpdateNote={(id, text) => setVisitNotes((prev) => ({ ...prev, [id]: text }))}
        onRemoveBookmark={handleToggleBookmark}
        onClearAll={() => setBookmarkedIds([])}
        onSelectEvent={setSelectedEvent}
      />

      <SubmitEventModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
        onAddEvent={(newEvent) => {
          setEvents((prev) => [newEvent, ...prev]);
          setBookmarkedIds((prev) => [newEvent.id, ...prev]);
        }}
      />
    </div>
  );
}
