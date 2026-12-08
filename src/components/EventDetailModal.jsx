import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  CalendarPlus,
  Car,
  Check,
  Clock,
  ExternalLink,
  Film,
  MapPin,
  MessageSquare,
  Route,
  Share2,
  Star,
  Users,
  X
} from 'lucide-react';
import {
  downloadEventIcs,
  getCrowdBadgeStyle,
  getGoogleMapsUrl
} from '../utils/calendar';
import { getCategoryFallbackImage } from '../data/belagaviEvents';
import { fetchEventReviews } from '../lib/supabase';
import { EventReviewsTab } from './EventReviewsTab';

export function EventDetailModal({
  event,
  initialTab = 'overview',
  reviewSummary,
  onReviewSubmitted,
  isBookmarked,
  onToggleBookmark,
  onClose,
  onPlayVideo,
  onInquireAboutEvent,
  lang,
  t
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [copiedShare, setCopiedShare] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [isLoadingReviews, setIsLoadingReviews] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab || 'overview');
  }, [event?.id, initialTab]);

  useEffect(() => {
    if (!event?.id) {
      setReviews([]);
      return undefined;
    }
    let cancelled = false;
    setIsLoadingReviews(true);
    fetchEventReviews(event.id)
      .then((list) => {
        if (!cancelled) setReviews(list);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingReviews(false);
      });

    return () => {
      cancelled = true;
    };
  }, [event?.id]);

  if (!event) return null;

  const totalReviewsCount = reviews.length || reviewSummary?.count || 0;

  const handleReviewAdded = (newReview) => {
    setReviews((prev) => {
      const updated = [newReview, ...prev];
      onReviewSubmitted?.(event.id, updated);
      return updated;
    });
  };

  const crowdStyle = getCrowdBadgeStyle(event.crowdLevel);
  const fallbackImg = getCategoryFallbackImage(event.category);
  const dynamicStatus = event.dynamicStatus || event.status;
  const displayTitle = lang === 'kn' ? event.titleKn || event.title : event.title;
  const displaySummary = lang === 'kn' ? event.summaryKn || event.summary : event.summary;

  const handleShare = async () => {
    const shareText = `${event.title} — ${event.dateLabel} (${event.timings}) at ${event.venueName}, ${event.neighborhood}, Belagavi`;
    if (navigator.share) {
      try {
        await navigator.share({ title: event.title, text: shareText });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={event.title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(17, 7, 38, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 840,
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: 22,
          background: 'var(--bg-card)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        {/* Top Banner Image */}
        <div style={{ position: 'relative', aspectRatio: '16 / 8', minHeight: 210, overflow: 'hidden' }}>
          <img
            src={event.coverImage || fallbackImg}
            alt={displayTitle}
            onError={(e) => {
              e.currentTarget.src = fallbackImg;
            }}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(17,7,38,0.22) 0%, rgba(17,7,38,0.88) 100%)'
            }}
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            style={{
              position: 'absolute',
              top: 14,
              right: 14,
              width: 38,
              height: 38,
              borderRadius: '9999px',
              border: '1px solid rgba(255,255,255,0.28)',
              background: 'rgba(17,7,38,0.78)',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={18} />
          </button>

          <div style={{ position: 'absolute', bottom: 16, left: 20, right: 20, color: '#FFFFFF' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: '9999px',
                  background: '#E845A6',
                  fontSize: '0.74rem',
                  fontWeight: 700
                }}
              >
                {t?.categories?.[event.category] || event.category}
              </span>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: '9999px',
                  background: 'rgba(28,232,208,0.2)',
                  border: '1px solid #1CE8D0',
                  color: '#1CE8D0',
                  fontSize: '0.74rem',
                  fontWeight: 700
                }}
              >
                {t?.statuses?.[dynamicStatus] || dynamicStatus}
              </span>
            </div>
            <h2 className="font-display" style={{ margin: 0, fontSize: 'clamp(1.3rem, 2.8vw, 1.85rem)' }}>
              {displayTitle}
            </h2>
            <div style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.82)', marginTop: 2 }}>
              {event.localTag} · Organized by {event.organizer}
            </div>
          </div>
        </div>

        {/* Action Toolbar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            padding: '14px 20px',
            borderBottom: '1px solid var(--border-subtle)',
            background: 'var(--bg-subtle)'
          }}
        >
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[
              { id: 'overview', label: t?.modalTabs?.overview || 'Location & Crowd' },
              { id: 'schedule', label: t?.modalTabs?.schedule || 'Schedule & Route' },
              {
                id: 'media',
                label: `${t?.modalTabs?.media || 'Photos & Video'} (${event.gallery?.length || 1})`
              },
              {
                id: 'reviews',
                label: t?.modalTabs?.reviews || 'Reviews',
                badge: totalReviewsCount
              }
            ].map((tabItem) => (
              <button
                key={tabItem.id}
                type="button"
                onClick={() => setActiveTab(tabItem.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '7px 14px',
                  borderRadius: '9999px',
                  border: 'none',
                  background: activeTab === tabItem.id ? 'var(--brand-violet-800)' : 'var(--bg-card)',
                  color: activeTab === tabItem.id ? '#FFFFFF' : 'var(--text-primary)',
                  fontWeight: 700,
                  fontSize: '0.82rem'
                }}
              >
                {tabItem.id === 'reviews' && (
                  <Star
                    size={13}
                    fill={activeTab === 'reviews' ? '#FFD166' : '#F59E0B'}
                    color={activeTab === 'reviews' ? '#FFD166' : '#F59E0B'}
                  />
                )}
                <span>{tabItem.label}</span>
                {typeof tabItem.badge === 'number' && (
                  <span
                    style={{
                      padding: '1px 7px',
                      borderRadius: '9999px',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      background:
                        activeTab === tabItem.id
                          ? 'rgba(28, 232, 208, 0.22)'
                          : 'var(--bg-subtle)',
                      color: activeTab === tabItem.id ? '#1CE8D0' : 'var(--brand-violet-600)'
                    }}
                  >
                    {tabItem.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => onToggleBookmark(event.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 14px',
                borderRadius: '9999px',
                border: 'none',
                background: isBookmarked ? '#1CE8D0' : 'var(--brand-violet-800)',
                color: isBookmarked ? '#170B32' : '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.82rem'
              }}
            >
              <Bookmark size={14} fill={isBookmarked ? '#170B32' : 'none'} />
              {isBookmarked ? 'Saved in Plan' : 'Bookmark Event'}
            </button>

            <button
              type="button"
              onClick={() => downloadEventIcs(event)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 12px',
                borderRadius: '9999px',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontWeight: 600,
                fontSize: '0.82rem'
              }}
            >
              <CalendarPlus size={14} />
              .ICS
            </button>

            <button
              type="button"
              onClick={handleShare}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 12px',
                borderRadius: '9999px',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontWeight: 600,
                fontSize: '0.82rem'
              }}
            >
              {copiedShare ? <Check size={14} color="#10b981" /> : <Share2 size={14} />}
              {copiedShare ? 'Copied' : 'Share'}
            </button>

            {onInquireAboutEvent && (
              <button
                type="button"
                onClick={() => onInquireAboutEvent(event)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 12px',
                  borderRadius: '9999px',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '0.82rem'
                }}
              >
                <MessageSquare size={14} color="var(--accent-magenta)" />
                Inquire
              </button>
            )}
          </div>
        </div>

        {/* Body Content */}
        <div style={{ padding: 20 }}>
          {activeTab === 'overview' && (
            <div style={{ display: 'grid', gap: 18 }}>
              <p style={{ margin: 0, fontSize: '0.96rem', color: 'var(--text-secondary)' }}>
                {displaySummary}
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 12
                }}
              >
                <div
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.76rem', fontWeight: 700, color: 'var(--brand-violet-600)' }}>
                    <Clock size={14} />
                    DATE &amp; TIMINGS
                  </div>
                  <div style={{ fontWeight: 700, marginTop: 4 }}>{event.dateLabel}</div>
                  <div className="font-mono" style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    {event.timings}
                  </div>
                  <div style={{ fontSize: '0.8rem', marginTop: 6, color: 'var(--text-muted)' }}>
                    Entry: <strong style={{ color: 'var(--text-primary)' }}>{event.entryFee}</strong>
                  </div>
                </div>

                <div
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent-magenta)' }}>
                    <Users size={14} />
                    CROWD FORECAST
                  </div>
                  <div style={{ marginTop: 6 }}>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '3px 10px',
                        borderRadius: '9999px',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        background: crowdStyle.bg,
                        color: crowdStyle.color,
                        border: `1px solid ${crowdStyle.border}`
                      }}
                    >
                      {event.crowdLevel}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.84rem', marginTop: 6, color: 'var(--text-secondary)' }}>
                    {event.expectedAttendance}
                  </div>
                </div>
              </div>

              {/* Exact Crowd Location Card */}
              <div
                style={{
                  padding: 16,
                  borderRadius: 16,
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-page)',
                  display: 'grid',
                  gap: 10
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700 }}>
                    <MapPin size={17} color="var(--accent-magenta)" />
                    Exact Crowd Location: {event.venueName} ({event.neighborhood})
                  </div>
                  <a
                    href={getGoogleMapsUrl(event)}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '6px 12px',
                      borderRadius: '9999px',
                      background: 'var(--brand-violet-800)',
                      color: '#FFFFFF',
                      textDecoration: 'none',
                      fontSize: '0.78rem',
                      fontWeight: 700
                    }}
                  >
                    Open Pin in Maps
                    <ExternalLink size={13} />
                  </a>
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {event.exactCrowdLocation}
                </div>
                {event.coordinates && (
                  <div className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    GPS: {event.coordinates.lat.toFixed(4)}° N, {event.coordinates.lng.toFixed(4)}° E
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 8,
                    paddingTop: 8,
                    borderTop: '1px solid var(--border-subtle)',
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)'
                  }}
                >
                  <Car size={16} color="var(--brand-violet-600)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Parking &amp; Access:</strong> {event.parkingInfo}
                  </span>
                </div>
              </div>

              {/* Visitor Tips */}
              {event.viewingTips?.length > 0 && (
                <div>
                  <h4 className="font-display" style={{ margin: '0 0 8px', fontSize: '1rem' }}>
                    Local Visitor Tips
                  </h4>
                  <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                    {event.viewingTips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'schedule' && (
            <div style={{ display: 'grid', gap: 18 }}>
              <div>
                <h4 className="font-display" style={{ margin: '0 0 10px', fontSize: '1.05rem' }}>
                  Program Schedule
                </h4>
                <div style={{ display: 'grid', gap: 10 }}>
                  {(event.schedule || []).map((slot, i) => (
                    <div
                      key={`${slot.time}-${i}`}
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        padding: '12px 14px',
                        borderRadius: 12,
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span
                          className="font-mono"
                          style={{
                            padding: '4px 10px',
                            borderRadius: 8,
                            background: 'var(--brand-violet-800)',
                            color: '#1CE8D0',
                            fontWeight: 700,
                            fontSize: '0.8rem'
                          }}
                        >
                          {slot.time}
                        </span>
                        <span style={{ fontWeight: 700 }}>{slot.title}</span>
                      </div>
                      <span style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                        {slot.spot}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {event.processionRoute && (
                <div>
                  <h4
                    className="font-display"
                    style={{
                      margin: '0 0 10px',
                      fontSize: '1.05rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7
                    }}
                  >
                    <Route size={17} color="var(--accent-magenta)" />
                    Traditional Procession Route &amp; ETAs
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    {event.processionRoute.map((step, i) => (
                      <div
                        key={step.stop}
                        style={{
                          flex: '1 1 150px',
                          padding: 12,
                          borderRadius: 12,
                          border: '1px solid var(--border-strong)',
                          background: 'var(--bg-page)'
                        }}
                      >
                        <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--accent-magenta)' }}>
                          STOP {i + 1} · {step.eta}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem', marginTop: 2 }}>
                          {step.stop}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'media' && (
            <div style={{ display: 'grid', gap: 16 }}>
              {event.videoReel && (
                <div
                  className="hero-canvas"
                  style={{
                    padding: 18,
                    borderRadius: 16,
                    color: '#FFFFFF',
                    display: 'grid',
                    gap: 14
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.74rem', color: '#1CE8D0', fontWeight: 700 }}>
                        FEATURED VIDEO REEL · {event.videoReel.duration}
                      </div>
                      <div className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                        {event.videoReel.title}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={() => onPlayVideo(event)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 7,
                          padding: '10px 18px',
                          borderRadius: '9999px',
                          border: 'none',
                          background: '#1CE8D0',
                          color: '#170B32',
                          fontWeight: 700
                        }}
                      >
                        <Film size={16} />
                        Watch Highlight Chapters
                      </button>
                      {event.videoReel.instagramUrl && (
                        <a
                          href={event.videoReel.instagramUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            padding: '10px 16px',
                            borderRadius: '9999px',
                            border: '1px solid rgba(255,255,255,0.3)',
                            background: 'rgba(232, 69, 166, 0.28)',
                            color: '#FFFFFF',
                            textDecoration: 'none',
                            fontWeight: 700,
                            fontSize: '0.88rem'
                          }}
                        >
                          Open on Instagram
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  {event.videoReel.embedUrl && (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'center',
                        background: 'rgba(14, 6, 32, 0.72)',
                        borderRadius: 14,
                        padding: 12,
                        border: '1px solid rgba(255,255,255,0.12)'
                      }}
                    >
                      <iframe
                        src={event.videoReel.embedUrl}
                        title={event.videoReel.title || `${event.title} Instagram Reel`}
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        style={{
                          width: '100%',
                          maxWidth: 380,
                          height: 480,
                          border: 'none',
                          borderRadius: 12,
                          background: '#160930'
                        }}
                      />
                    </div>
                  )}
                </div>
              )}

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                  gap: 14
                }}
              >
                {(event.gallery || []).map((photo, idx) => (
                  <figure
                    key={`${photo.url}-${idx}`}
                    style={{
                      margin: 0,
                      borderRadius: 14,
                      overflow: 'hidden',
                      border: '1px solid var(--border-subtle)',
                      background: 'var(--bg-subtle)'
                    }}
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                    />
                    <figcaption style={{ padding: '10px 12px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <EventReviewsTab
              eventId={event.id}
              reviews={reviews}
              isLoading={isLoadingReviews}
              onReviewAdded={handleReviewAdded}
              t={t}
            />
          )}
        </div>
      </div>
    </div>
  );
}
