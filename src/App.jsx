import React, { useEffect, useMemo, useState } from 'react';
import { CalendarX2, History, Sparkles } from 'lucide-react';
import { INITIAL_EVENTS } from './data/belagaviEvents';
import { TRANSLATIONS } from './i18n/translations';
import {
  buildReviewSummariesFromList,
  fetchAllReviewSummaries,
  fetchBelagaviEvents,
  isSupabaseConfigured
} from './lib/supabase';
import { computeDynamicEventStatus, getUpcomingCountdownLabel } from './utils/calendar';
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
import { SkyshotsBackground } from './components/SkyshotsBackground';

const STORAGE_KEYS = {
  BOOKMARKS: 'utsav_belagavi_bookmarks_v1',
  NOTES: 'utsav_belagavi_notes_v1',
  THEME: 'utsav_belagavi_night_theme_v1',
  LANG: 'utsav_belagavi_lang_v1'
};

export default function App() {
  const [rawEvents, setRawEvents] = useState(INITIAL_EVENTS);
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

  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.LANG) === 'kn' ? 'kn' : 'en';
    } catch {
      return 'en';
    }
  });

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const [activeSection, setActiveSection] = useState('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('All Areas');
  const [selectedStatus, setSelectedStatus] = useState('active');

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedEventTab, setSelectedEventTab] = useState('overview');
  const [reviewSummaries, setReviewSummaries] = useState({});
  const [videoEvent, setVideoEvent] = useState(null);
  const [inquiryEventSlug, setInquiryEventSlug] = useState('');
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);

  const handleOpenEventModal = (event, tab = 'overview') => {
    setSelectedEventTab(tab);
    setSelectedEvent(event);
  };

  const handleReviewSubmitted = (eventId, updatedEventReviews) => {
    const updatedMap = buildReviewSummariesFromList(updatedEventReviews);
    if (updatedMap[eventId]) {
      setReviewSummaries((prev) => ({
        ...prev,
        [eventId]: updatedMap[eventId]
      }));
    }
  };

  useEffect(() => {
    let cancelled = false;
    fetchAllReviewSummaries()
      .then((summaries) => {
        if (!cancelled && summaries) {
          setReviewSummaries(summaries);
        }
      })
      .catch(() => {
        // Ignore review summary fetch failures
      });
    const renderEventCard = (event) => (
    <EventCard
      key={event.id}
      event={event}
      reviewSummary={reviewSummaries[event.id]}
      isBookmarked={bookmarkedIds.includes(event.id)}
      onToggleBookmark={handleToggleBookmark}
      onSelect={handleOpenEventModal}
      onPlayVideo={setVideoEvent}
      lang={lang}
      t={t}
    />
  );

  return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setIsLoadingEvents(false);
      return undefined;
    }

    let cancelled = false;
    fetchBelagaviEvents()
      .then((dbEvents) => {
        if (!cancelled && Array.isArray(dbEvents) && dbEvents.length > 0) {
          setRawEvents(dbEvents);
        }
      })
      .catch(() => {
        // Keep fallback dataset if offline
      })
      .finally(() => {
        if (!cancelled) setIsLoadingEvents(false);
      });

    const renderEventCard = (event) => (
    <EventCard
      key={event.id}
      event={event}
      reviewSummary={reviewSummaries[event.id]}
      isBookmarked={bookmarkedIds.includes(event.id)}
      onToggleBookmark={handleToggleBookmark}
      onSelect={handleOpenEventModal}
      onPlayVideo={setVideoEvent}
      lang={lang}
      t={t}
    />
  );

  return () => {
      cancelled = true;
    };
  }, []);

  // Compute dynamic status and relative countdown label against user's local date/time
  const events = useMemo(() => {
    const now = new Date();
    return rawEvents.map((ev) => {
      const dynamicStatus = computeDynamicEventStatus(ev, now);
      return {
        ...ev,
        dynamicStatus,
        countdownLabel:
          dynamicStatus === 'Upcoming'
            ? getUpcomingCountdownLabel({ ...ev, dynamicStatus }, lang, now)
            : null
      };
    });
  }, [rawEvents, lang]);

  const featuredEvents = useMemo(() => {
    const featured = events
      .filter((ev) => ev.featured)
      .sort((a, b) => {
        if (a.id === 'karnataka-rajyotsava-belagavi') return -1;
        if (b.id === 'karnataka-rajyotsava-belagavi') return 1;
        return 0;
      });
    const renderEventCard = (event) => (
    <EventCard
      key={event.id}
      event={event}
      reviewSummary={reviewSummaries[event.id]}
      isBookmarked={bookmarkedIds.includes(event.id)}
      onToggleBookmark={handleToggleBookmark}
      onSelect={handleOpenEventModal}
      onPlayVideo={setVideoEvent}
      lang={lang}
      t={t}
    />
  );

  return (featured.length > 0 ? featured : events).slice(0, 6);
  }, [events]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarkedIds));
    } catch {
      // ignore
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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const baseFilteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((ev) => {
      const matchesCategory = selectedCategory === 'all' || ev.category === selectedCategory;
      const matchesNeighborhood =
        selectedNeighborhood === 'All Areas' || ev.neighborhood === selectedNeighborhood;
      const matchesQuery =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        (ev.titleKn || '').toLowerCase().includes(q) ||
        ev.venueName.toLowerCase().includes(q) ||
        ev.neighborhood.toLowerCase().includes(q) ||
        ev.localTag.toLowerCase().includes(q) ||
        ev.summary.toLowerCase().includes(q);
      return matchesCategory && matchesNeighborhood && matchesQuery;
    });
  }, [events, searchQuery, selectedCategory, selectedNeighborhood]);

  const statusCounts = useMemo(() => {
    let active = 0;
    let upcoming = 0;
    let completed = 0;
    for (const ev of baseFilteredEvents) {
      if (ev.dynamicStatus === 'Live Now') {
        active += 1;
      } else if (ev.dynamicStatus === 'Upcoming') {
        active += 1;
        upcoming += 1;
      } else if (ev.dynamicStatus === 'Completed') {
        completed += 1;
      }
    }
    return {
      all: baseFilteredEvents.length,
      active,
      upcoming,
      completed
    };
  }, [baseFilteredEvents]);

  const { activeFilteredEvents, completedFilteredEvents, filteredEvents } = useMemo(() => {
    const statusOrder = { 'Live Now': 0, Upcoming: 1, Completed: 2 };
    const sortBySchedule = (a, b) => {
      const sDiff = (statusOrder[a.dynamicStatus] ?? 3) - (statusOrder[b.dynamicStatus] ?? 3);
      if (sDiff !== 0) return sDiff;
      if (a.dynamicStatus === 'Completed') {
        const renderEventCard = (event) => (
    <EventCard
      key={event.id}
      event={event}
      reviewSummary={reviewSummaries[event.id]}
      isBookmarked={bookmarkedIds.includes(event.id)}
      onToggleBookmark={handleToggleBookmark}
      onSelect={handleOpenEventModal}
      onPlayVideo={setVideoEvent}
      lang={lang}
      t={t}
    />
  );

  return (b.startDateISO || '').localeCompare(a.startDateISO || '');
      }
      const renderEventCard = (event) => (
    <EventCard
      key={event.id}
      event={event}
      reviewSummary={reviewSummaries[event.id]}
      isBookmarked={bookmarkedIds.includes(event.id)}
      onToggleBookmark={handleToggleBookmark}
      onSelect={handleOpenEventModal}
      onPlayVideo={setVideoEvent}
      lang={lang}
      t={t}
    />
  );

  return (a.startDateISO || '').localeCompare(b.startDateISO || '');
    };

    const sortedBase = [...baseFilteredEvents].sort(sortBySchedule);
    const matchesSelected = (ev) => {
      if (selectedStatus === 'all') return true;
      if (selectedStatus === 'active') {
        return ev.dynamicStatus === 'Live Now' || ev.dynamicStatus === 'Upcoming';
      }
      return ev.dynamicStatus === selectedStatus;
    };

    const filtered = sortedBase.filter(matchesSelected);
    return {
      activeFilteredEvents: filtered.filter((ev) => ev.dynamicStatus !== 'Completed'),
      completedFilteredEvents: filtered.filter((ev) => ev.dynamicStatus === 'Completed'),
      filteredEvents: filtered
    };
  }, [baseFilteredEvents, selectedStatus]);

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
    setSelectedStatus('active');
  };

  const handleInquireAboutEvent = (event) => {
    setSelectedEvent(null);
    setInquiryEventSlug(event.id);
    handleNavigate('inquiries');
  };

  const renderEventCard = (event) => (
    <EventCard
      key={event.id}
      event={event}
      reviewSummary={reviewSummaries[event.id]}
      isBookmarked={bookmarkedIds.includes(event.id)}
      onToggleBookmark={handleToggleBookmark}
      onSelect={handleOpenEventModal}
      onPlayVideo={setVideoEvent}
      lang={lang}
      t={t}
    />
  );

  return (
    <div className="page-bottom-spacer" style={{ position: 'relative' }}>
      <SkyshotsBackground variant="ambient" isNightTheme={isNightTheme} />
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        savedCount={bookmarkedIds.length}
        onOpenPlanner={() => setIsPlannerOpen(true)}
        onOpenSubmit={() => setIsSubmitOpen(true)}
        isNightTheme={isNightTheme}
        onToggleTheme={() => setIsNightTheme((prev) => !prev)}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'kn' : 'en'))}
        t={t}
      />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <HeroSection
          featuredEvents={featuredEvents}
          totalEvents={events.length}
          reviewSummaries={reviewSummaries}
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          onSelectEvent={handleOpenEventModal}
          onNavigate={handleNavigate}
          lang={lang}
          t={t}
        />

        {/* Discovery Directory */}
        <section id="discover-events" style={{ paddingBlock: '44px 52px', background: 'transparent' }}>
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
                  {t.discoverEyebrow}
                  {isLoadingEvents ? ' · Syncing...' : ''}
                </span>
                <h2 className="font-display" style={{ margin: 0, fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>
                  {t.discoverTitle}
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
              statusCounts={statusCounts}
              resultCount={filteredEvents.length}
              onResetFilters={handleResetFilters}
              t={t}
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
                  Try clearing your search or selecting “{t.allAreas}” to explore more listings.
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
            ) : selectedStatus === 'all' ? (
              <div style={{ display: 'grid', gap: 36 }}>
                {activeFilteredEvents.length > 0 && (
                  <div className="events-grid">
                    {activeFilteredEvents.map(renderEventCard)}
                  </div>
                )}

                {completedFilteredEvents.length > 0 && (
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 10,
                        paddingBottom: 12,
                        marginBottom: 20,
                        borderBottom: '1px solid var(--border-strong)'
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 7,
                            fontWeight: 800,
                            fontSize: '1.08rem',
                            color: 'var(--text-primary)'
                          }}
                          className="font-display"
                        >
                          <History size={18} color="var(--text-muted)" />
                          {t.completedSectionTitle}
                          <span
                            style={{
                              padding: '2px 8px',
                              borderRadius: '9999px',
                              background: 'var(--bg-subtle)',
                              border: '1px solid var(--border-subtle)',
                              fontSize: '0.75rem',
                              color: 'var(--text-muted)'
                            }}
                          >
                            {completedFilteredEvents.length}
                          </span>
                        </div>
                        <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                          {t.completedSectionSubtitle}
                        </p>
                      </div>
                    </div>

                    <div className="events-grid">
                      {completedFilteredEvents.map(renderEventCard)}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="events-grid">
                {filteredEvents.map(renderEventCard)}
              </div>
            )}
          </div>
        </section>

        <CrowdMapExplorer
          events={events}
          onSelectEvent={handleOpenEventModal}
          isNightTheme={isNightTheme}
          t={t}
        />

        <ScheduleTimeline
          events={events}
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          onSelectEvent={handleOpenEventModal}
          lang={lang}
          t={t}
        />

        <MediaGallerySection
          events={events}
          onPlayVideo={setVideoEvent}
          onSelectEvent={handleOpenEventModal}
          lang={lang}
          t={t}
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
        t={t}
      />

      <EventDetailModal
        event={selectedEvent}
        initialTab={selectedEventTab}
        reviewSummary={selectedEvent ? reviewSummaries[selectedEvent.id] : null}
        onReviewSubmitted={handleReviewSubmitted}
        isBookmarked={selectedEvent ? bookmarkedIds.includes(selectedEvent.id) : false}
        onToggleBookmark={handleToggleBookmark}
        onClose={() => {
          setSelectedEvent(null);
          setSelectedEventTab('overview');
        }}
        onPlayVideo={(ev) => {
          setSelectedEvent(null);
          setVideoEvent(ev);
        }}
        onInquireAboutEvent={handleInquireAboutEvent}
        lang={lang}
        t={t}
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
        onSelectEvent={handleOpenEventModal}
        lang={lang}
        t={t}
      />

      <SubmitEventModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
      />
    </div>
  );
}
