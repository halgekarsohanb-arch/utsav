import React from 'react';
import {
  Bookmark,
  CalendarDays,
  Compass,
  Film,
  Languages,
  MapPin,
  MessageSquare,
  Moon,
  PlusCircle,
  Sun
} from 'lucide-react';
import { BrandMark } from './BrandMark';

export function Header({
  activeSection,
  onNavigate,
  savedCount,
  onOpenPlanner,
  onOpenSubmit,
  isNightTheme,
  onToggleTheme,
  lang,
  onToggleLang,
  t
}) {
  const navItems = [
    { id: 'explore', label: t.nav.explore, icon: Compass },
    { id: 'schedule', label: t.nav.schedule, icon: CalendarDays },
    { id: 'map', label: t.nav.map, icon: MapPin },
    { id: 'media', label: t.nav.media, icon: Film },
    { id: 'inquiries', label: t.nav.inquiries, icon: MessageSquare }
  ];

  return (
    <header className="main-header">
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 68,
          gap: 10
        }}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('explore');
          }}
          style={{ textDecoration: 'none', flexShrink: 0 }}
          aria-label="utsav Belagavi home"
        >
          <BrandMark />
        </a>

        <nav className="nav-links-desktop" aria-label="Primary sections">
          {navItems.map((item) => {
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
                  gap: 6,
                  padding: '8px 12px',
                  borderRadius: '9999px',
                  border: active ? '1px solid rgba(28, 232, 208, 0.45)' : '1px solid transparent',
                  background: active ? 'rgba(28, 232, 208, 0.14)' : 'transparent',
                  color: active ? '#1CE8D0' : 'rgba(255, 255, 255, 0.86)',
                  fontWeight: active ? 700 : 500,
                  fontSize: '0.84rem',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.18s ease'
                }}
              >
                <Icon size={14} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexShrink: 0 }}>
          {/* EN / ಕನ್ನಡ Switcher */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language between English and Kannada"
            title="Switch Language: EN / ಕನ್ನಡ"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              height: 36,
              padding: '0 11px',
              borderRadius: '9999px',
              border: '1px solid rgba(28, 232, 208, 0.35)',
              background: 'rgba(255,255,255,0.08)',
              color: '#FFFFFF',
              fontSize: '0.78rem',
              fontWeight: 700
            }}
          >
            <Languages size={14} color="#1CE8D0" />
            <span style={{ color: lang === 'en' ? '#1CE8D0' : 'rgba(255,255,255,0.65)' }}>EN</span>
            <span style={{ opacity: 0.4 }}>/</span>
            <span style={{ color: lang === 'kn' ? '#1CE8D0' : 'rgba(255,255,255,0.65)' }}>ಕನ್ನಡ</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={isNightTheme ? 'Switch to Daylight Mode' : 'Switch to Utsav Dark Mode'}
            aria-label="Toggle color theme"
            style={{
              width: 36,
              height: 36,
              borderRadius: '9999px',
              border: '1px solid rgba(255,255,255,0.18)',
              background: 'rgba(255,255,255,0.08)',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {isNightTheme ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={onOpenSubmit}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 12px',
              borderRadius: '9999px',
              border: '1px solid rgba(232, 69, 166, 0.5)',
              background: 'rgba(232, 69, 166, 0.18)',
              color: '#FFFFFF',
              fontWeight: 600,
              fontSize: '0.82rem',
              whiteSpace: 'nowrap'
            }}
          >
            <PlusCircle size={15} color="#E845A6" />
            <span className="hide-xs">{t.postEvent}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPlanner}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 13px',
              borderRadius: '9999px',
              border: 'none',
              background: '#1CE8D0',
              color: '#170B32',
              fontWeight: 700,
              fontSize: '0.82rem',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 16px rgba(28, 232, 208, 0.28)'
            }}
          >
            <Bookmark size={14} fill={savedCount > 0 ? '#170B32' : 'none'} />
            <span>{t.myPlan}</span>
            <span
              style={{
                background: '#2A1454',
                color: '#FFFFFF',
                borderRadius: '9999px',
                padding: '1px 7px',
                fontSize: '0.73rem',
                fontWeight: 700
              }}
            >
              {savedCount}
            </span>
          </button>
        </div>
      </div>
      <style>{`
        @media (max-width: 520px) {
          .hide-xs { display: none; }
        }
      `}</style>
    </header>
  );
}
