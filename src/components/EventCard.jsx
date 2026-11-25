import React from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Calendar,
  Camera,
  Clock,
  Film,
  MapPin,
  Users
} from 'lucide-react';
import { getCrowdBadgeStyle } from '../utils/calendar';

export function EventCard({ event, isBookmarked, onToggleBookmark, onSelect, onPlayVideo }) {
  const crowdStyle = getCrowdBadgeStyle(event.crowdLevel);
  const isLive = event.status === 'Live Now';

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
      {/* Card Image */}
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
          background: '#241049'
        }}
      >
        <img
          src={event.coverImage}
          alt={event.title}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.35s ease'
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(20,8,45,0.12) 40%, rgba(20,8,45,0.78) 100%)'
          }}
        />

        {/* Top Badges */}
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
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 10px',
              borderRadius: '9999px',
              fontSize: '0.73rem',
              fontWeight: 700,
              background: isLive ? 'rgba(232, 69, 166, 0.94)' : 'rgba(24, 12, 48, 0.82)',
              color: isLive ? '#FFFFFF' : '#1CE8D0',
              border: '1px solid rgba(255,255,255,0.16)',
              backdropFilter: 'blur(8px)'
            }}
          >
            {isLive && <span className="live-dot" style={{ backgroundColor: '#FFFFFF' }} />}
            {event.status}
          </span>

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

        {/* Bottom Overlay Chips */}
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
              background: 'rgba(255,255,255,0.16)',
              backdropFilter: 'blur(8px)',
              color: '#FFFFFF',
              fontSize: '0.73rem',
              fontWeight: 600
            }}
          >
            {event.category}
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
                  onPlayVideo(event);
                }}
                aria-label={`Play video preview for ${event.title}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '3px 9px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(28,232,208,0.45)',
                  background: 'rgba(28,232,208,0.18)',
                  color: '#1CE8D0',
                  fontSize: '0.72rem',
                  fontWeight: 700
                }}
              >
                <Film size={12} />
                Reel
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div
        style={{
          padding: '16px 18px 18px',
          display: 'flex',
          flexDirection: 'column',
          flex: 1
        }}
      >
        <div
          style={{
            fontSize: '0.76rem',
            fontWeight: 600,
            color: 'var(--brand-violet-600)',
            marginBottom: 4
          }}
        >
          {event.localTag}
        </div>

        <h3
          className="font-display"
          onClick={() => onSelect(event)}
          style={{
            margin: '0 0 8px',
            fontSize: '1.14rem',
            fontWeight: 700,
            lineHeight: 1.25,
            cursor: 'pointer',
            color: 'var(--text-primary)'
          }}
        >
          {event.title}
        </h3>

        <p
          style={{
            margin: '0 0 14px',
            fontSize: '0.86rem',
            color: 'var(--text-secondary)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {event.summary}
        </p>

        {/* Key Facts */}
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
            <Calendar size={14} color="var(--brand-violet-600)" />
            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{event.dateLabel}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Clock size={14} color="var(--brand-violet-600)" />
            <span className="font-mono" style={{ fontSize: '0.78rem' }}>
              {event.timings}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 7 }}>
            <MapPin size={14} color="var(--accent-magenta)" style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong style={{ color: 'var(--text-primary)' }}>{event.venueName}</strong> ·{' '}
              {event.neighborhood}
            </span>
          </div>
        </div>

        {/* Footer */}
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
              border: `1px solid ${crowdStyle.border}`
            }}
          >
            <Users size={12} />
            {event.crowdLevel}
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
              fontSize: '0.8rem'
            }}
          >
            Timings &amp; Map
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
