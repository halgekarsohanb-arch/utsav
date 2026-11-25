import React from 'react';
import {
  Bookmark,
  CalendarDays,
  Compass,
  Film,
  MapPin,
  MessageSquare,
  Moon,
  PlusCircle,
  Sun
} from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { id: 'explore', label: 'Discover', icon: Compass },
  { id: 'schedule', label: 'Schedule', icon: CalendarDays },
  { id: 'map', label: 'Crowd Map', icon: MapPin },
  { id: 'media', label: 'Media', icon: Film },
  { id: 'inquiries', label: 'Inquiries', icon: MessageSquare }
];

export function Header({
  activeSection,
  onNavigate,
  savedCount,
  onOpenPlanner,
  onOpenSubmit,
  isNightTheme,
  onToggleTheme
}) {
  return (
    <header className="main-header">
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 68,
          gap: 12
        }}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('explore');
          }}
          style={{ textDecoration: 'none' }}
          aria-label="utsav Belagavi home"
        >
          <BrandMark />
        </a>

        <nav className="nav-links-desktop" aria-label="Primary sections">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '8px 14px',
                  borderRadius: '9999px',
                  border: active ? '1px solid rgba(28, 232, 208, 0.45)' : '1px solid transparent',
                  background: active ? 'rgba(28, 232, 208, 0.14)' : 'transparent',
                  color: active ? '#1CE8D0' : 'rgba(255, 255, 255, 0.85)',
                  fontWeight: active ? 700 : 500,
                  fontSize: '0.88rem',
                  transition: 'all 0.18s ease'
                }}
              >
                <Icon size={15} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={onToggleTheme}
            title={isNightTheme ? 'Switch to Daylight Editorial Mode' : 'Switch to Utsav Night Mode'}
            aria-label="Toggle color theme"
            style={{
              width: 38,
              height: 38,
              borderRadius: '9999px',
              border: '1px solid rgba(255,255,255,0.18)',
              background: 'rgba(255,255,255,0.08)',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {isNightTheme ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            onClick={onOpenSubmit}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 13px',
              borderRadius: '9999px',
              border: '1px solid rgba(232, 69, 166, 0.5)',
              background: 'rgba(232, 69, 166, 0.18)',
              color: '#FFFFFF',
              fontWeight: 600,
              fontSize: '0.84rem'
            }}
          >
            <PlusCircle size={15} color="#E845A6" />
            <span className="hide-xs">Post Event</span>
          </button>

          <button
            type="button"
            onClick={onOpenPlanner}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              padding: '8px 14px',
              borderRadius: '9999px',
              border: 'none',
              background: '#1CE8D0',
              color: '#170B32',
              fontWeight: 700,
              fontSize: '0.84rem',
              boxShadow: '0 4px 16px rgba(28, 232, 208, 0.28)'
            }}
          >
            <Bookmark size={15} fill={savedCount > 0 ? '#170B32' : 'none'} />
            <span>My Plan</span>
            <span
              style={{
                background: '#2A1454',
                color: '#FFFFFF',
                borderRadius: '9999px',
                padding: '1px 7px',
                fontSize: '0.75rem',
                fontWeight: 700
              }}
            >
              {savedCount}
            </span>
          </button>
        </div>
      </div>
      <style>{`
        @media (max-width: 479px) {
          .hide-xs { display: none; }
        }
      `}</style>
    </header>
  );
}
