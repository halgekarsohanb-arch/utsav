import React from 'react';
import { Bookmark, CalendarDays, Compass, Film, MapPin } from 'lucide-react';

export function MobileBottomNav({ activeSection, onNavigate, savedCount, onOpenPlanner }) {
  const items = [
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'schedule', label: 'Schedule', icon: CalendarDays },
    { id: 'map', label: 'Crowd Map', icon: MapPin },
    { id: 'media', label: 'Media', icon: Film },
    { id: 'saved', label: `Plan (${savedCount})`, icon: Bookmark }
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
              fontSize: '0.68rem'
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
