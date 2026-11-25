import React, { useEffect, useState } from 'react';
import { Camera, Film, Pause, Play, Sparkles, X } from 'lucide-react';

export function VideoReelModal({ event, onClose }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const slides = event?.gallery?.length
    ? event.gallery
    : [{ url: event?.coverImage, caption: event?.title }];

  useEffect(() => {
    if (!event || !isPlaying) return undefined;
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 110);
    return () => clearInterval(timer);
  }, [event, isPlaying]);

  if (!event) return null;

  const activeSlideIdx = Math.min(
    slides.length - 1,
    Math.floor((progress / 100) * slides.length)
  );
  const activeSlide = slides[activeSlideIdx];
  const highlights = event.videoReel?.highlights || [event.exactCrowdLocation];
  const activeHighlight = highlights[activeSlideIdx % highlights.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Video reel for ${event.title}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        background: 'rgba(13, 6, 30, 0.86)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 780,
          borderRadius: 22,
          overflow: 'hidden',
          background: '#1B0D38',
          border: '1px solid rgba(255,255,255,0.16)',
          color: '#FFFFFF',
          boxShadow: '0 24px 64px rgba(0,0,0,0.6)'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 18px',
            borderBottom: '1px solid rgba(255,255,255,0.12)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Film size={18} color="#1CE8D0" />
            <div>
              <div className="font-display" style={{ fontWeight: 700, fontSize: '1rem' }}>
                {event.videoReel?.title || event.title}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.7)' }}>
                {event.venueName} · {event.neighborhood}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video reel"
            style={{
              width: 34,
              height: 34,
              borderRadius: '9999px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.08)',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Simulated Reel Viewport */}
        <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden', background: '#0E0620' }}>
          <img
            src={activeSlide.url}
            alt={activeSlide.caption}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: isPlaying ? 'scale(1.06)' : 'scale(1)',
              transition: 'transform 6s ease'
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(14,6,32,0.18) 0%, rgba(14,6,32,0.84) 100%)'
            }}
          />

          <div
            style={{
              position: 'absolute',
              top: 14,
              left: 14,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 11px',
              borderRadius: '9999px',
              background: 'rgba(232,69,166,0.9)',
              fontSize: '0.74rem',
              fontWeight: 700
            }}
          >
            <Sparkles size={12} />
            Belagavi Highlight Reel · {event.videoReel?.duration || '01:45'}
          </div>

          <div style={{ position: 'absolute', bottom: 18, left: 18, right: 18 }}>
            <div style={{ fontSize: '0.76rem', color: '#1CE8D0', fontWeight: 700, marginBottom: 4 }}>
              CHAPTER {activeSlideIdx + 1} OF {slides.length} · {activeHighlight}
            </div>
            <div style={{ fontSize: '1.02rem', fontWeight: 600 }}>{activeSlide.caption}</div>
          </div>
        </div>

        {/* Controls */}
        <div style={{ padding: '14px 18px', display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              style={{
                width: 38,
                height: 38,
                borderRadius: '9999px',
                border: 'none',
                background: '#1CE8D0',
                color: '#170B32',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
              aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
            >
              {isPlaying ? <Pause size={17} /> : <Play size={17} />}
            </button>

            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              aria-label="Seek video reel timeline"
              style={{ flex: 1, accentColor: '#1CE8D0' }}
            />

            <span className="font-mono" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.78)' }}>
              {event.videoReel?.duration || '01:45'}
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {highlights.map((h, i) => (
              <button
                key={h}
                type="button"
                onClick={() => setProgress(Math.round((i / highlights.length) * 100))}
                style={{
                  padding: '5px 10px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(255,255,255,0.18)',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#FFFFFF',
                  fontSize: '0.75rem'
                }}
              >
                {i + 1}. {h}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function MediaGallerySection({ events, onPlayVideo, onSelectEvent }) {
  const [filterType, setFilterType] = useState('all');

  const mediaCards = events.slice(0, 6);

  return (
    <section
      id="media-gallery"
      className="hero-canvas"
      style={{
        paddingBlock: '56px',
        color: '#FFFFFF'
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 16,
            marginBottom: 24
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
                color: '#1CE8D0',
                marginBottom: 6
              }}
            >
              <Camera size={14} />
              Belagavi Visual Archive &amp; Video Reels
            </span>
            <h2 className="font-display" style={{ margin: 0, fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>
              Photos, Stage Previews &amp; Procession Reels
            </h2>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            {[
              { id: 'all', label: 'All Media' },
              { id: 'reels', label: 'Video Reels' },
              { id: 'photos', label: 'Photo Stories' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterType(tab.id)}
                style={{
                  padding: '7px 14px',
                  borderRadius: '9999px',
                  border:
                    filterType === tab.id
                      ? '1px solid #1CE8D0'
                      : '1px solid rgba(255,255,255,0.2)',
                  background:
                    filterType === tab.id ? 'rgba(28,232,208,0.18)' : 'rgba(255,255,255,0.06)',
                  color: filterType === tab.id ? '#1CE8D0' : '#FFFFFF',
                  fontSize: '0.8rem',
                  fontWeight: 700
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="events-grid">
          {mediaCards.map((ev) => (
            <div
              key={ev.id}
              className="glass-dark"
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden' }}>
                <img
                  src={ev.coverImage}
                  alt={ev.title}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 35%, rgba(18,8,38,0.86) 100%)'
                  }}
                />
                {filterType !== 'photos' && (
                  <button
                    type="button"
                    onClick={() => onPlayVideo(ev)}
                    aria-label={`Play reel for ${ev.title}`}
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: 52,
                      height: 52,
                      borderRadius: '9999px',
                      border: '2px solid #FFFFFF',
                      background: 'rgba(232, 69, 166, 0.9)',
                      color: '#FFFFFF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.45)'
                    }}
                  >
                    <Play size={20} fill="#FFFFFF" />
                  </button>
                )}

                <div
                  style={{
                    position: 'absolute',
                    bottom: 10,
                    left: 12,
                    right: 12,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.75rem'
                  }}
                >
                  <span style={{ color: '#1CE8D0', fontWeight: 700 }}>{ev.neighborhood}</span>
                  <span className="font-mono" style={{ opacity: 0.9 }}>
                    {ev.videoReel?.duration || '01:45'}
                  </span>
                </div>
              </div>

              <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div style={{ minWidth: 0 }}>
                  <div
                    className="font-display"
                    style={{
                      fontWeight: 700,
                      fontSize: '0.96rem',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {ev.videoReel?.title || ev.title}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.72)' }}>
                    {ev.gallery?.length || 1} photos · {ev.venueName}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectEvent(ev)}
                  style={{
                    padding: '6px 11px',
                    borderRadius: '9999px',
                    border: '1px solid rgba(255,255,255,0.24)',
                    background: 'rgba(255,255,255,0.08)',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    flexShrink: 0
                  }}
                >
                  Gallery
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
