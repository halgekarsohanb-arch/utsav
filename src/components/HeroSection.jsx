import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Star,
  Users
} from 'lucide-react';
import { HeroStarburstArt } from './BrandMark';
import { BELAGAVI_CROWD_ZONES, getCategoryFallbackImage } from '../data/belagaviEvents';

export function HeroSection({
  featuredEvents,
  totalEvents,
  reviewSummaries = {},
  bookmarkedIds,
  onToggleBookmark,
  onSelectEvent,
  onNavigate,
  lang,
  t
}) {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const fireworkRef = useRef(null);
  const current = featuredEvents[spotlightIndex % featuredEvents.length] || featuredEvents[0];
  const currentSummary = current ? reviewSummaries[current.id] : null;
  const isSaved = current ? bookmarkedIds.includes(current.id) : false;

  const displayTitle = current
    ? lang === 'kn'
      ? current.titleKn || current.title
      : current.title
    : '';

  const handleHeroBackgroundClick = (e) => {
    if (e.target.closest('button, a, input, select, textarea, [role="button"]')) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    fireworkRef.current?.burstAt(e.clientX - rect.left, e.clientY - rect.top);
  };

  return (
    <section
      id="top"
      className="hero-canvas"
      onClick={handleHeroBackgroundClick}
      style={{
        paddingBlock: '36px 52px',
        color: '#FFFFFF'
      }}
    >
      <HeroStarburstArt fireworkRef={fireworkRef} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="hero-bento">
          {/* Left Column */}
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                borderRadius: '9999px',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.18)',
                fontSize: '0.8rem',
                fontWeight: 600,
                marginBottom: 18
              }}
            >
              <span className="live-dot" />
              <span>{t.heroBadge}</span>
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(1.95rem, 4.1vw, 3.2rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                margin: '0 0 16px'
              }}
            >
              {t.heroTitlePrefix}{' '}
              <span style={{ color: '#1CE8D0' }}>{t.heroTitleProcession}</span>{' '}
              {t.heroTitleAnd}{' '}
              <span style={{ color: '#E845A6' }}>{t.heroTitleCultural}</span>{' '}
              {t.heroTitleSuffix}
            </h1>

            <p
              style={{
                fontSize: '1.01rem',
                color: 'rgba(255,255,255,0.86)',
                maxWidth: 560,
                margin: '0 0 24px'
              }}
            >
              {t.heroDescription}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 28 }}>
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 22px',
                  borderRadius: '9999px',
                  border: 'none',
                  background: '#1CE8D0',
                  color: '#170B32',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  boxShadow: '0 10px 26px rgba(28, 232, 208, 0.3)'
                }}
              >
                {t.exploreCta}
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('map')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 20px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(255,255,255,0.28)',
                  background: 'rgba(255,255,255,0.08)',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  fontSize: '0.95rem'
                }}
              >
                <MapPin size={16} color="#E845A6" />
                {t.crowdMapCta}
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: 12,
                maxWidth: 520
              }}
            >
              <div className="glass-dark" style={{ padding: '12px 14px', borderRadius: 14 }}>
                <div className="font-display" style={{ fontSize: '1.45rem', fontWeight: 800, color: '#1CE8D0' }}>
                  {totalEvents}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.78)' }}>
                  {t.stats.events}
                </div>
              </div>
              <div className="glass-dark" style={{ padding: '12px 14px', borderRadius: 14 }}>
                <div className="font-display" style={{ fontSize: '1.45rem', fontWeight: 800, color: '#E845A6' }}>
                  {BELAGAVI_CROWD_ZONES.length} Zones
                </div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.78)' }}>
                  {t.stats.zones}
                </div>
              </div>
              <div className="glass-dark" style={{ padding: '12px 14px', borderRadius: 14 }}>
                <div className="font-display" style={{ fontSize: '1.45rem', fontWeight: 800, color: '#FFFFFF' }}>
                  Leaflet
                </div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.78)' }}>
                  {t.stats.access}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Spotlight Card */}
          {current && (
            <div
              className="glass-dark"
              style={{
                borderRadius: 22,
                overflow: 'hidden',
                boxShadow: '0 24px 54px rgba(13, 5, 31, 0.5)'
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden' }}>
                <img
                  src={current.coverImage || getCategoryFallbackImage(current.category)}
                  alt={displayTitle}
                  onError={(e) => {
                    e.currentTarget.src = getCategoryFallbackImage(current.category);
                  }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(22,9,49,0.2) 0%, rgba(22,9,49,0.88) 100%)'
                  }}
                />

                <div
                  style={{
                    position: 'absolute',
                    top: 14,
                    left: 14,
                    right: 14,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '5px 11px',
                        borderRadius: '9999px',
                        background: 'rgba(232, 69, 166, 0.92)',
                        color: '#FFFFFF',
                        fontSize: '0.75rem',
                        fontWeight: 700
                      }}
                    >
                      <Sparkles size={13} />
                      {t.spotlightLabel} · {t.statuses[current.dynamicStatus] || current.dynamicStatus}
                      {current.countdownLabel ? ` · ${current.countdownLabel}` : ''}
                    </span>

                    {Number(current.crazeScore) >= 85 && current.crazeBadge && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          padding: '5px 10px',
                          borderRadius: '9999px',
                          background: 'rgba(22, 9, 49, 0.84)',
                          border: '1px solid rgba(255, 209, 102, 0.5)',
                          color: '#FFD166',
                          fontSize: '0.73rem',
                          fontWeight: 800
                        }}
                      >
                        <span aria-hidden="true">🔥</span>
                        {t.crazeBadges?.[current.crazeBadge] || current.crazeBadge}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(current.id)}
                    aria-label={isSaved ? 'Remove from visit plan' : 'Bookmark event'}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '9999px',
                      border: '1px solid rgba(255,255,255,0.28)',
                      background: isSaved ? '#1CE8D0' : 'rgba(22,9,49,0.72)',
                      color: isSaved ? '#170B32' : '#FFFFFF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Bookmark size={16} fill={isSaved ? '#170B32' : 'none'} />
                  </button>
                </div>

                <div style={{ position: 'absolute', bottom: 14, left: 16, right: 16 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      marginBottom: 4
                    }}
                  >
                    <div style={{ fontSize: '0.76rem', color: '#1CE8D0', fontWeight: 700 }}>
                      {current.neighborhood} · {t.categories[current.category] || current.category}
                    </div>
                    {currentSummary && currentSummary.count > 0 && (
                      <button
                        type="button"
                        onClick={() => onSelectEvent(current, 'reviews')}
                        aria-label={`View ${currentSummary.count} reviews for ${displayTitle}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          padding: '3px 9px',
                          borderRadius: '9999px',
                          border: '1px solid rgba(255, 209, 102, 0.45)',
                          background: 'rgba(22, 9, 49, 0.82)',
                          color: '#FFFFFF',
                          fontSize: '0.73rem',
                          fontWeight: 700,
                          whiteSpace: 'nowrap'
                        }}
                      >
                        <Star size={11} fill="#FFD166" color="#FFD166" />
                        <span>{currentSummary.average.toFixed(1)}</span>
                        <span style={{ color: 'rgba(255,255,255,0.72)', fontWeight: 600 }}>
                          ({currentSummary.count})
                        </span>
                      </button>
                    )}
                  </div>
                  <h2 className="font-display" style={{ margin: 0, fontSize: '1.24rem', lineHeight: 1.2 }}>
                    {displayTitle}
                  </h2>
                </div>
              </div>

              <div style={{ padding: '16px 18px' }}>
                <div
                  style={{
                    display: 'grid',
                    gap: 8,
                    fontSize: '0.85rem',
                    color: 'rgba(255,255,255,0.88)',
                    marginBottom: 14
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <Calendar size={15} color="#1CE8D0" />
                    <span>{current.dateLabel}</span>
                    <span style={{ opacity: 0.45 }}>•</span>
                    <Clock size={15} color="#1CE8D0" />
                    <span>{current.timings}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <MapPin size={15} color="#E845A6" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{current.exactCrowdLocation}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Users size={15} color="#1CE8D0" />
                    <span>
                      {current.expectedAttendance} ({t.crowdLevels[current.crowdLevel] || current.crowdLevel})
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    borderTop: '1px solid rgba(255,255,255,0.12)',
                    paddingTop: 12
                  }}
                >
                  <div style={{ display: 'flex', gap: 6 }}>
                    {featuredEvents.map((ev, i) => (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => setSpotlightIndex(i)}
                        aria-label={`View spotlight ${ev.title}`}
                        style={{
                          width: i === spotlightIndex ? 24 : 8,
                          height: 8,
                          borderRadius: '9999px',
                          border: 'none',
                          background: i === spotlightIndex ? '#1CE8D0' : 'rgba(255,255,255,0.3)',
                          transition: 'all 0.2s ease',
                          padding: 0
                        }}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectEvent(current)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 14px',
                      borderRadius: '9999px',
                      border: '1px solid rgba(28, 232, 208, 0.5)',
                      background: 'rgba(28, 232, 208, 0.14)',
                      color: '#1CE8D0',
                      fontWeight: 700,
                      fontSize: '0.82rem'
                    }}
                  >
                    {t.fullScheduleMedia}
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
