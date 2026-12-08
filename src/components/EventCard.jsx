import React from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Calendar,
  Camera,
  Clock,
  Film,
  MapPin,
  Star,
  Users
} from 'lucide-react';
import { getCategoryFallbackImage } from '../data/belagaviEvents';
import { getCrowdBadgeStyle, getUpcomingCountdownLabel } from '../utils/calendar';

export function EventCard({
  event,
  reviewSummary,
  isBookmarked,
  onToggleBookmark,
  onSelect,
  onPlayVideo,
  lang,
  t
}) {
  const crowdStyle = getCrowdBadgeStyle(event.crowdLevel);
  const dynamicStatus = event.dynamicStatus || event.status;
  const isLive = dynamicStatus === 'Live Now';
  const isCompleted = dynamicStatus === 'Completed';
  const countdownLabel =
    event.countdownLabel || getUpcomingCountdownLabel(event, lang);

  const primaryTitle = lang === 'kn' ? event.titleKn || event.title : event.title;
  const secondaryTitle = lang === 'kn' ? event.title : event.titleKn || event.localTag;
  const displaySummary = lang === 'kn' ? event.summaryKn || event.summary : event.summary;
  const fallbackUrl = getCategoryFallbackImage(event.category);
  const isHighCraze = Number(event.crazeScore) >= 85;
  const crazeLabel = event.crazeBadge
    ? t.crazeBadges?.[event.crazeBadge] || event.crazeBadge
    : null;

  return (
    <article
      className="event-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        height: '100%'
      }}
    >
      {/* Unified 16:9 Cover Media */}
      <div
        onClick={() => onSelect(event)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(event);
          }
        }}
        style={{
          position: 'relative',
          aspectRatio: '16 / 9',
          overflow: 'hidden',
          cursor: 'pointer',
          background: '#241049',
          flexShrink: 0
        }}
      >
        <img
          src={event.coverImage || fallbackUrl}
          alt={primaryTitle}
          loading="lazy"
          onError={(e) => {
            if (e.currentTarget.src !== window.location.origin + fallbackUrl) {
              e.currentTarget.src = fallbackUrl;
            }
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: isCompleted ? 'saturate(0.75) brightness(0.92)' : 'none',
            transition: 'transform 0.35s ease'
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(20,8,45,0.16) 35%, rgba(20,8,45,0.84) 100%)'
          }}
        />

        {/* Top Badges: Dynamic Status + Bookmark */}
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            right: 12,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 10px',
                borderRadius: '9999px',
                fontSize: '0.73rem',
                fontWeight: 700,
                background: isLive
                  ? 'rgba(232, 69, 166, 0.94)'
                  : isCompleted
                    ? 'rgba(30, 27, 46, 0.88)'
                    : 'rgba(24, 12, 48, 0.84)',
                color: isLive ? '#FFFFFF' : isCompleted ? '#94A3B8' : '#1CE8D0',
                border: isCompleted
                  ? '1px solid rgba(148, 163, 184, 0.32)'
                  : '1px solid rgba(255,255,255,0.16)',
                backdropFilter: 'blur(8px)'
              }}
            >
              {isLive && <span className="live-dot" style={{ backgroundColor: '#FFFFFF' }} />}
              {t.statuses[dynamicStatus] || dynamicStatus}
            </span>

            {countdownLabel && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '4px 9px',
                  borderRadius: '9999px',
                  fontSize: '0.71rem',
                  fontWeight: 700,
                  background: 'rgba(28, 232, 208, 0.92)',
                  color: '#170B32',
                  boxShadow: '0 2px 10px rgba(28, 232, 208, 0.28)'
                }}
              >
                {countdownLabel}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(event.id);
            }}
            aria-label={isBookmarked ? `Remove ${event.title} from saved plan` : `Bookmark ${event.title}`}
            style={{
              width: 34,
              height: 34,
              borderRadius: '9999px',
              border: '1px solid rgba(255,255,255,0.28)',
              background: isBookmarked ? '#1CE8D0' : 'rgba(24, 12, 48, 0.78)',
              color: isBookmarked ? '#170B32' : '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.15s ease'
            }}
          >
            <Bookmark size={15} fill={isBookmarked ? '#170B32' : 'none'} />
          </button>
        </div>

        {/* Bottom Media Overlay: Category Badge + Gallery/Reel Pills */}
        <div
          style={{
            position: 'absolute',
            bottom: 10,
            left: 12,
            right: 12,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8
          }}
        >
          <span
            style={{
              padding: '4px 10px',
              borderRadius: '9999px',
              background: 'rgba(255,255,255,0.18)',
              backdropFilter: 'blur(8px)',
              color: '#FFFFFF',
              fontSize: '0.73rem',
              fontWeight: 600
            }}
          >
            {t.categories[event.category] || event.category}
          </span>

          <div style={{ display: 'flex', gap: 6 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                padding: '3px 8px',
                borderRadius: '9999px',
                background: 'rgba(18, 8, 38, 0.78)',
                color: '#FFFFFF',
                fontSize: '0.72rem'
              }}
            >
              <Camera size={12} color="#1CE8D0" />
              {event.gallery?.length || 1}
            </span>
            {event.videoReel && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(event, 'media');
                }}
                aria-label={`Play video preview for ${event.title}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '3px 9px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(28,232,208,0.45)',
                  background: 'rgba(28,232,208,0.2)',
                  color: '#1CE8D0',
                  fontSize: '0.72rem',
                  fontWeight: 700
                }}
              >
                <Film size={12} />
                {t.reelLabel}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Unified Card Body */}
      <div
        style={{
          padding: '16px 18px 18px',
          display: 'flex',
          flexDirection: 'column',
          flex: 1
        }}
      >
        {/* High-Craze Pill + Rating Pill Row */}
        {(isHighCraze || (reviewSummary && reviewSummary.count > 0)) && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              marginBottom: 6,
              flexWrap: 'wrap'
            }}
          >
            {isHighCraze ? (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '3px 9px',
                  borderRadius: '9999px',
                  background: 'linear-gradient(135deg, rgba(232, 69, 166, 0.18), rgba(245, 158, 11, 0.2))',
                  border: '1px solid rgba(232, 69, 166, 0.42)',
                  color: '#E845A6',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.01em'
                }}
              >
                <span aria-hidden="true">🔥</span>
                <span>{crazeLabel || 'High Craze'}</span>
              </span>
            ) : (
              <span />
            )}

            {reviewSummary && reviewSummary.count > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(event, 'reviews');
                }}
                aria-label={`View ${reviewSummary.count} reviews for ${primaryTitle}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '2px 8px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(245, 158, 11, 0.4)',
                  background: 'var(--accent-amber-soft)',
                  color: 'var(--text-primary)',
                  fontSize: '0.73rem',
                  fontWeight: 700,
                  flexShrink: 0,
                  whiteSpace: 'nowrap'
                }}
              >
                <Star size={11} fill="#F59E0B" color="#F59E0B" />
                <span>{reviewSummary.average.toFixed(1)}</span>
                <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>
                  ({reviewSummary.count})
                </span>
              </button>
            )}
          </div>
        )}

        {/* Bilingual Title Block */}
        <div
          style={{
            fontSize: '0.76rem',
            fontWeight: 600,
            color: 'var(--brand-violet-600)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            marginBottom: 4
          }}
          title={secondaryTitle}
        >
          {secondaryTitle}
        </div>

        <h3
          className="font-display"
          onClick={() => onSelect(event)}
          style={{
            margin: '0 0 8px',
            fontSize: '1.12rem',
            fontWeight: 700,
            lineHeight: 1.25,
            minHeight: '2.5em',
            cursor: 'pointer',
            color: 'var(--text-primary)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {primaryTitle}
        </h3>

        {/* 2-line Clamped Description */}
        <p
          className="line-clamp-2"
          style={{
            margin: '0 0 14px',
            fontSize: '0.86rem',
            color: 'var(--text-secondary)'
          }}
        >
          {displaySummary}
        </p>

        {/* Consistent Date / Time / Venue Metadata Block */}
        <div
          style={{
            display: 'grid',
            gap: 7,
            fontSize: '0.82rem',
            color: 'var(--text-secondary)',
            marginBottom: 14,
            padding: '10px 12px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-subtle)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Calendar size={14} color="var(--brand-violet-600)" style={{ flexShrink: 0 }} />
            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{event.dateLabel}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Clock size={14} color="var(--brand-violet-600)" style={{ flexShrink: 0 }} />
            <span className="font-mono" style={{ fontSize: '0.78rem' }}>
              {event.timings}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 7 }}>
            <MapPin size={14} color="var(--accent-magenta)" style={{ flexShrink: 0, marginTop: 2 }} />
            <span
              style={{
                display: '-webkit-box',
                WebkitLineClamp: 1,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}
              title={`${event.venueName} · ${event.neighborhood}`}
            >
              <strong style={{ color: 'var(--text-primary)' }}>{event.venueName}</strong> ·{' '}
              {event.neighborhood}
            </span>
          </div>
        </div>

        {/* Consistent Bottom Footer Bar */}
        <div
          style={{
            marginTop: 'auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            paddingTop: 10,
            borderTop: '1px solid var(--border-subtle)'
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '4px 10px',
              borderRadius: '9999px',
              fontSize: '0.74rem',
              fontWeight: 700,
              background: crowdStyle.bg,
              color: crowdStyle.color,
              border: `1px solid ${crowdStyle.border}`,
              whiteSpace: 'nowrap'
            }}
          >
            <Users size={12} />
            {t.crowdLevels[event.crowdLevel] || event.crowdLevel}
          </span>

          <button
            type="button"
            onClick={() => onSelect(event)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '7px 12px',
              borderRadius: '9999px',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              fontWeight: 700,
              fontSize: '0.8rem',
              whiteSpace: 'nowrap'
            }}
          >
            {t.timingsMapBtn}
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
