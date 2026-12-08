import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, MessageSquarePlus, Send, Sparkles, Star } from 'lucide-react';
import { buildReviewSummariesFromList, submitEventReview } from '../lib/supabase';

const CROWD_VIBE_OPTIONS = ['Manageable', 'Packed', 'Well-Organized', 'Family-Friendly'];

const VIBE_STYLES = {
  Manageable: {
    bg: 'rgba(16, 185, 129, 0.14)',
    color: '#10B981',
    border: 'rgba(16, 185, 129, 0.35)'
  },
  Packed: {
    bg: 'rgba(232, 69, 166, 0.14)',
    color: '#E845A6',
    border: 'rgba(232, 69, 166, 0.35)'
  },
  'Well-Organized': {
    bg: 'rgba(28, 232, 208, 0.14)',
    color: '#1CE8D0',
    border: 'rgba(28, 232, 208, 0.38)'
  },
  'Family-Friendly': {
    bg: 'rgba(245, 158, 11, 0.14)',
    color: '#F59E0B',
    border: 'rgba(245, 158, 11, 0.38)'
  }
};

function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatRelativeDate(isoDate, rt) {
  const ts = new Date(isoDate).getTime();
  if (!Number.isFinite(ts)) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return rt.justNow || 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}${rt.minutesAgo || 'm ago'}`;
  const diffHrs = Math.floor(diffMin / 60);
  if (diffHrs < 24) return `${diffHrs}${rt.hoursAgo || 'h ago'}`;
  const diffDays = Math.floor(diffHrs / 24);
  if (diffDays === 1) return rt.dayAgo || '1 day ago';
  if (diffDays < 30) return `${diffDays} ${rt.daysAgo || 'days ago'}`;
  return new Date(ts).toLocaleDateString();
}

export function EventReviewsTab({
  eventId,
  reviews,
  isLoading,
  onReviewAdded,
  t
}) {
  const rt = t?.reviews || {};
  const [isFormOpen, setIsFormOpen] = useState(false);
  const autoOpenedForEventRef = useRef(null);

  useEffect(() => {
    if (!isLoading && autoOpenedForEventRef.current !== eventId) {
      autoOpenedForEventRef.current = eventId;
      setIsFormOpen(reviews.length === 0);
    }
  }, [isLoading, eventId, reviews.length]);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewerName, setReviewerName] = useState('');
  const [crowdExperience, setCrowdExperience] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const summary = useMemo(() => {
    const map = buildReviewSummariesFromList(reviews);
    return (
      map[eventId] || {
        average: 0,
        count: 0,
        breakdown: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
      }
    );
  }, [reviews, eventId]);

  const activeStarValue = hoverRating || rating;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setToastMsg('');

    setIsSubmitting(true);
    try {
      const created = await submitEventReview({
        eventId,
        reviewerName,
        rating,
        crowdExperience: crowdExperience || null,
        comment
      });
      onReviewAdded(created);
      setReviewerName('');
      setCrowdExperience('');
      setComment('');
      setRating(5);
      setIsFormOpen(false);
      setToastMsg(rt.successToast || 'Thank you! Your review has been posted.');
    } catch (err) {
      setErrorMsg(err?.message || 'Could not post review right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      {/* Rating Summary Header */}
      <div
        style={{
          padding: 16,
          borderRadius: 16,
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border-subtle)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 16,
          alignItems: 'center'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              minWidth: 78,
              padding: '10px 12px',
              borderRadius: 14,
              background: 'var(--bg-card)',
              border: '1px solid var(--border-strong)',
              textAlign: 'center'
            }}
          >
            <div
              className="font-display"
              style={{
                fontSize: '1.75rem',
                fontWeight: 800,
                lineHeight: 1.05,
                color: 'var(--text-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4
              }}
            >
              {summary.count > 0 ? summary.average.toFixed(1) : '—'}
              <Star size={18} fill="#F59E0B" color="#F59E0B" />
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 4 }}>
              {summary.count > 0
                ? `${summary.count} ${
                    summary.count === 1
                      ? rt.basedOnSingular || 'review'
                      : rt.basedOnPlural || 'reviews'
                  }`
                : rt.noRatingsYet || 'No ratings yet'}
            </div>
          </div>

          <div>
            <h4 className="font-display" style={{ margin: '0 0 6px', fontSize: '1rem' }}>
              {rt.sectionTitle || 'Community Reviews & Ratings'}
            </h4>
            <button
              type="button"
              onClick={() => {
                setIsFormOpen((prev) => !prev);
                setErrorMsg('');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 14px',
                borderRadius: '9999px',
                border: 'none',
                background: isFormOpen ? 'var(--bg-card)' : '#1CE8D0',
                color: isFormOpen ? 'var(--text-primary)' : '#170B32',
                fontWeight: 700,
                fontSize: '0.8rem',
                boxShadow: isFormOpen ? 'inset 0 0 0 1px var(--border-strong)' : undefined
              }}
            >
              <MessageSquarePlus size={14} />
              {isFormOpen ? rt.hideFormBtn || 'Close Form' : rt.writeReviewBtn || 'Write a Review'}
            </button>
          </div>
        </div>

        {/* 5-star to 1-star breakdown bars */}
        <div style={{ display: 'grid', gap: 5 }}>
          {[5, 4, 3, 2, 1].map((star) => {
            const count = summary.breakdown[star] || 0;
            const pct = summary.count > 0 ? Math.round((count / summary.count) * 100) : 0;
            return (
              <div
                key={star}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '28px 1fr 28px',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.74rem',
                  color: 'var(--text-secondary)'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontWeight: 700 }}>
                  {star}
                  <Star size={11} fill="#F59E0B" color="#F59E0B" />
                </span>
                <div
                  style={{
                    height: 7,
                    borderRadius: '9999px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    overflow: 'hidden'
                  }}
                >
                  <div
                    style={{
                      width: `${pct}%`,
                      height: '100%',
                      borderRadius: '9999px',
                      background: star >= 4 ? '#1CE8D0' : star === 3 ? '#F59E0B' : '#E845A6',
                      transition: 'width 0.25s ease'
                    }}
                  />
                </div>
                <span className="font-mono" style={{ textAlign: 'right', color: 'var(--text-muted)' }}>
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Confirmation Toast */}
      {toastMsg && (
        <div
          role="status"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '11px 14px',
            borderRadius: 12,
            background: 'rgba(16, 185, 129, 0.14)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            color: '#10B981',
            fontSize: '0.85rem',
            fontWeight: 600
          }}
        >
          <CheckCircle2 size={17} />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Write a Review Form */}
      {isFormOpen && (
        <form
          onSubmit={handleSubmit}
          style={{
            padding: 16,
            borderRadius: 16,
            background: 'var(--bg-page)',
            border: '1px solid var(--border-strong)',
            display: 'grid',
            gap: 14
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>
                {rt.ratingLabel || 'Your Rating'} *
              </div>
              <div
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                onMouseLeave={() => setHoverRating(0)}
              >
                {[1, 2, 3, 4, 5].map((starValue) => {
                  const filled = starValue <= activeStarValue;
                  return (
                    <button
                      key={starValue}
                      type="button"
                      onMouseEnter={() => setHoverRating(starValue)}
                      onClick={() => setRating(starValue)}
                      aria-label={`Rate ${starValue} out of 5 stars`}
                      style={{
                        padding: 4,
                        border: 'none',
                        background: 'transparent',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: filled ? 'scale(1.06)' : 'scale(1)',
                        transition: 'transform 0.12s ease'
                      }}
                    >
                      <Star
                        size={24}
                        fill={filled ? '#F59E0B' : 'none'}
                        color={filled ? '#F59E0B' : 'var(--text-muted)'}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ flex: '1 1 220px' }}>
              <label
                htmlFor={`reviewer-name-${eventId}`}
                style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 5 }}
              >
                {rt.nameLabel || 'Your Name'} *
              </label>
              <input
                id={`reviewer-name-${eventId}`}
                type="text"
                required
                maxLength={60}
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder={rt.namePlaceholder || 'e.g., Rohan Kulkarni'}
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: 10,
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.88rem'
                }}
              />
            </div>
          </div>

          {/* Crowd Vibe Quick-Tag Pills */}
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>
              {rt.vibeLabel || 'Actual Crowd Vibe (Optional)'}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {CROWD_VIBE_OPTIONS.map((vibe) => {
                const selected = crowdExperience === vibe;
                return (
                  <button
                    key={vibe}
                    type="button"
                    onClick={() => setCrowdExperience((prev) => (prev === vibe ? '' : vibe))}
                    style={{
                      padding: '5px 12px',
                      borderRadius: '9999px',
                      border: selected ? '1px solid #E845A6' : '1px solid var(--border-strong)',
                      background: selected ? 'rgba(232, 69, 166, 0.16)' : 'var(--bg-card)',
                      color: selected ? '#E845A6' : 'var(--text-secondary)',
                      fontSize: '0.78rem',
                      fontWeight: 700
                    }}
                  >
                    {rt.vibes?.[vibe] || vibe}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comment Textarea with live 400-char counter */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
              <label
                htmlFor={`review-comment-${eventId}`}
                style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}
              >
                {rt.commentLabel || 'Your Experience & Tips'} *
              </label>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.72rem',
                  color: comment.length >= 380 ? '#E845A6' : 'var(--text-muted)'
                }}
              >
                {comment.length} / 400
              </span>
            </div>
            <textarea
              id={`review-comment-${eventId}`}
              required
              rows={3}
              maxLength={400}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={
                rt.commentPlaceholder ||
                'Share crowd flow, best viewing spots, parking tips, or stage highlights...'
              }
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontSize: '0.88rem',
                resize: 'vertical'
              }}
            />
          </div>

          {errorMsg && (
            <div style={{ color: '#E845A6', fontSize: '0.82rem', fontWeight: 600 }}>
              {errorMsg}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '9px 18px',
                borderRadius: '9999px',
                border: 'none',
                background: 'var(--brand-violet-800)',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.84rem',
                opacity: isSubmitting ? 0.7 : 1
              }}
            >
              <Send size={14} />
              {isSubmitting ? rt.submittingBtn || 'Posting...' : rt.submitBtn || 'Post Review'}
            </button>
          </div>
        </form>
      )}

      {/* Reviews Feed */}
      {isLoading ? (
        <div style={{ padding: '24px 12px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          {rt.loading || 'Loading community reviews...'}
        </div>
      ) : reviews.length === 0 ? (
        <div
          style={{
            padding: '28px 18px',
            textAlign: 'center',
            borderRadius: 16,
            border: '1px dashed var(--border-strong)',
            background: 'var(--bg-subtle)'
          }}
        >
          <Sparkles size={26} color="var(--accent-magenta)" style={{ marginInline: 'auto', marginBottom: 8 }} />
          <div className="font-display" style={{ fontWeight: 700, fontSize: '0.98rem', marginBottom: 4 }}>
            {rt.emptyTitle || 'No reviews yet — be the first to share your experience!'}
          </div>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            {rt.emptyDesc ||
              'Help fellow Belagavi visitors with crowd updates, parking notes, and honest ratings.'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {reviews.map((review) => {
            const vibeStyle = review.crowdExperience ? VIBE_STYLES[review.crowdExperience] : null;
            return (
              <article
                key={review.id}
                style={{
                  padding: '14px 16px',
                  borderRadius: 14,
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-subtle)',
                  display: 'grid',
                  gap: 8
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div
                      aria-hidden="true"
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: '9999px',
                        background: 'linear-gradient(135deg, #4c2b8e 0%, #E845A6 100%)',
                        color: '#FFFFFF',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '0.78rem',
                        flexShrink: 0
                      }}
                    >
                      {getInitials(review.reviewerName)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                        {review.reviewerName}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              size={12}
                              fill={s <= review.rating ? '#F59E0B' : 'none'}
                              color={s <= review.rating ? '#F59E0B' : 'var(--text-muted)'}
                            />
                          ))}
                        </span>
                        <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                          {formatRelativeDate(review.createdAt, rt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {review.crowdExperience && vibeStyle && (
                    <span
                      style={{
                        padding: '3px 10px',
                        borderRadius: '9999px',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        background: vibeStyle.bg,
                        color: vibeStyle.color,
                        border: `1px solid ${vibeStyle.border}`
                      }}
                    >
                      {rt.vibes?.[review.crowdExperience] || review.crowdExperience}
                    </span>
                  )}
                </div>

                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {review.comment}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
