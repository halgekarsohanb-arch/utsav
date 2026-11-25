import React, { useState } from 'react';
import { CheckCircle2, PlusCircle, X } from 'lucide-react';
import { CATEGORIES, NEIGHBORHOODS } from '../data/belagaviEvents';
import { submitCommunityEvent } from '../lib/supabase';

export function SubmitEventModal({ isOpen, onClose, onAddEvent }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Public Festivals');
  const [neighborhood, setNeighborhood] = useState('Tilakwadi');
  const [venueName, setVenueName] = useState('');
  const [exactCrowdLocation, setExactCrowdLocation] = useState('');
  const [dateLabel, setDateLabel] = useState('Dec 22, 2026');
  const [startDateISO, setStartDateISO] = useState('2026-12-22');
  const [timings, setTimings] = useState('5:30 PM – 9:30 PM');
  const [organizer, setOrganizer] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [entryFee, setEntryFee] = useState('Free Public Entry');
  const [crowdLevel, setCrowdLevel] = useState('Moderate');
  const [summary, setSummary] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successTitle, setSuccessTitle] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (title.trim().length < 3 || venueName.trim().length < 2) {
      setErrorMsg('Please enter an event title (at least 3 characters) and venue name.');
      return;
    }

    setIsSubmitting(true);
    try {
      const createdEvent = await submitCommunityEvent({
        title,
        category,
        neighborhood,
        venueName,
        exactCrowdLocation,
        dateLabel,
        startDateISO,
        timings,
        organizer,
        contactEmail,
        contactPhone,
        entryFee,
        crowdLevel,
        summary
      });

      onAddEvent(createdEvent);
      setSuccessTitle(createdEvent.title);
      setTitle('');
      setVenueName('');
      setExactCrowdLocation('');
      setOrganizer('');
      setContactEmail('');
      setContactPhone('');
      setSummary('');
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to publish event to Supabase. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSuccessTitle('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Post a Belagavi community event"
      onClick={handleClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 68,
        background: 'rgba(17, 7, 38, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 590,
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: 22,
          background: 'var(--bg-card)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <div
          className="hero-canvas"
          style={{
            padding: '18px 20px',
            color: '#FFFFFF',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <PlusCircle size={20} color="#1CE8D0" />
            <div>
              <h2 className="font-display" style={{ margin: 0, fontSize: '1.2rem' }}>
                Publish a Belagavi Event
              </h2>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.78)' }}>
                Saved directly to our Supabase community database
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close submit modal"
            style={{
              width: 34,
              height: 34,
              borderRadius: '9999px',
              border: '1px solid rgba(255,255,255,0.22)',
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

        {successTitle ? (
          <div style={{ padding: '32px 24px', textAlign: 'center', display: 'grid', gap: 12 }}>
            <CheckCircle2 size={44} color="#10b981" style={{ marginInline: 'auto' }} />
            <h3 className="font-display" style={{ margin: 0, fontSize: '1.3rem' }}>
              Event Published to Belagavi Hub!
            </h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <strong>{successTitle}</strong> is now saved in Supabase and live in the directory.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, paddingTop: 6 }}>
              <button
                type="button"
                onClick={() => setSuccessTitle('')}
                style={{
                  padding: '9px 16px',
                  borderRadius: '9999px',
                  border: '1px solid var(--border-strong)',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  fontWeight: 600
                }}
              >
                Post Another
              </button>
              <button
                type="button"
                onClick={handleClose}
                style={{
                  padding: '9px 20px',
                  borderRadius: '9999px',
                  border: 'none',
                  background: 'var(--brand-violet-800)',
                  color: '#FFFFFF',
                  fontWeight: 700
                }}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ padding: 20, display: 'grid', gap: 13 }}>
            <div>
              <label style={labelStyle}>Event / Festival Title *</label>
              <input
                required
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Shahapur Deepavali Akash Kandil Exhibition"
                style={inputStyle}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
              <div>
                <label style={labelStyle}>Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} style={inputStyle}>
                  {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Belagavi Neighborhood</label>
                <select
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  style={inputStyle}
                >
                  {NEIGHBORHOODS.filter((n) => n !== 'All Areas').map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
              <div>
                <label style={labelStyle}>Venue / Gathering Spot *</label>
                <input
                  required
                  type="text"
                  value={venueName}
                  onChange={(e) => setVenueName(e.target.value)}
                  placeholder="e.g., Nath Pai Circle, Shahapur"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Organizer / Mandal</label>
                <input
                  type="text"
                  value={organizer}
                  onChange={(e) => setOrganizer(e.target.value)}
                  placeholder="e.g., Youth Cultural Club"
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
              <div>
                <label style={labelStyle}>Event Start Date</label>
                <input
                  type="date"
                  value={startDateISO}
                  onChange={(e) => setStartDateISO(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Display Date Label</label>
                <input
                  type="text"
                  value={dateLabel}
                  onChange={(e) => setDateLabel(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Timings</label>
                <input
                  type="text"
                  value={timings}
                  onChange={(e) => setTimings(e.target.value)}
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
              <div>
                <label style={labelStyle}>Entry Fee / Pass Info</label>
                <input
                  type="text"
                  value={entryFee}
                  onChange={(e) => setEntryFee(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Expected Crowd Level</label>
                <select value={crowdLevel} onChange={(e) => setCrowdLevel(e.target.value)} style={inputStyle}>
                  <option value="Smooth">Smooth</option>
                  <option value="Moderate">Moderate</option>
                  <option value="High Crowd">High Crowd</option>
                  <option value="Peak Surge">Peak Surge</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
              <div>
                <label style={labelStyle}>Organizer Email (Optional)</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="contact@mandal.org"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Coordinator Phone (Optional)</label>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  style={inputStyle}
                />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Exact Crowd Landmark / Crossroad</label>
              <input
                type="text"
                value={exactCrowdLocation}
                onChange={(e) => setExactCrowdLocation(e.target.value)}
                placeholder="e.g., Main stage opposite RPD Cross gate, entry via 1st Gate"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Description &amp; Highlights</label>
              <textarea
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Share cultural highlights, procession stops, or stage details..."
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                style={{
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: 'var(--accent-magenta-soft)',
                  color: '#b91c68',
                  fontSize: '0.84rem',
                  fontWeight: 600
                }}
              >
                {errorMsg}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, paddingTop: 6 }}>
              <button
                type="button"
                onClick={handleClose}
                style={{
                  padding: '10px 18px',
                  borderRadius: '9999px',
                  border: '1px solid var(--border-strong)',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  fontWeight: 600
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  padding: '10px 20px',
                  borderRadius: '9999px',
                  border: 'none',
                  background: 'var(--brand-violet-800)',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  opacity: isSubmitting ? 0.7 : 1
                }}
              >
                {isSubmitting ? 'Publishing...' : 'Publish Listing'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: '0.79rem',
  fontWeight: 700,
  marginBottom: 4
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 12,
  border: '1px solid var(--border-strong)',
  background: 'var(--bg-page)',
  color: 'var(--text-primary)',
  fontSize: '0.88rem',
  fontFamily: 'inherit'
};
