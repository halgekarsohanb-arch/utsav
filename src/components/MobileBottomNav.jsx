import React from 'react';
import { Bookmark, CalendarDays, Compass, Film, MapPin } from 'lucide-react';

export function MobileBottomNav({ activeSection, onNavigate, savedCount, onOpenPlanner, t }) {
  const items = [
    { id: 'explore', label: t.nav.explore, icon: Compass },
    { id: 'schedule', label: t.nav.schedule, icon: CalendarDays },
    { id: 'map', label: t.nav.map, icon: MapPin },
    { id: 'media', label: t.nav.media, icon: Film },
    { id: 'saved', label: `${t.myPlan} (${savedCount})`, icon: Bookmark }
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
      {items.map((item) => {
        const Icon = item.icon;
        const isSaved = item.id === 'saved';
        const active = !isSaved && activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => (isSaved ? onOpenPlanner() : onNavigate(item.id))}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              background: 'transparent',
              border: 'none',
              padding: '4px 2px',
              color: active ? 'var(--brand-violet-700)' : 'var(--text-muted)',
              fontWeight: active ? 700 : 600,
              fontSize: '0.67rem'
            }}
          >
            <Icon
              size={18}
              color={
                isSaved && savedCount > 0
                  ? 'var(--accent-magenta)'
                  : active
                    ? 'var(--brand-violet-700)'
                    : 'currentColor'
              }
            />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
