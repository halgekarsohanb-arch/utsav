import React, { useState } from 'react';
import { CheckCircle2, ImagePlus, PlusCircle, ShieldCheck, X } from 'lucide-react';
import { CATEGORIES, NEIGHBORHOODS } from '../data/belagaviEvents';
import { submitPendingEvent } from '../lib/supabase';

export function SubmitEventModal({ isOpen, onClose }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Public Festivals');
  const [neighborhood, setNeighborhood] = useState('Tilakwadi');
  const [venueName, setVenueName] = useState('');
  const [exactCrowdLocation, setExactCrowdLocation] = useState('');
  const [startDate, setStartDate] = useState('2026-12-12');
  const [endDate, setEndDate] = useState('2026-12-12');
  const [startTime, setStartTime] = useState('17:30');
  const [endTime, setEndTime] = useState('21:30');
  const [crowdLevel, setCrowdLevel] = useState('Moderate');
  const [expectedAttendance, setExpectedAttendance] = useState('1,500+ attendees');
  const [organizer, setOrganizer] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [summary, setSummary] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Please choose an image smaller than 5 MB (JPEG, PNG, or WebP).');
      return;
    }
    setErrorMsg('');
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const resetForm = () => {
    setTitle('');
    setVenueName('');
    setExactCrowdLocation('');
    setOrganizer('');
    setContactEmail('');
    setContactPhone('');
    setSummary('');
    setImageFile(null);
    setImagePreview('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (
      title.trim().length < 3 ||
      venueName.trim().length < 2 ||
      organizer.trim().length < 2 ||
      contactEmail.trim().length < 5
    ) {
      setErrorMsg('Please complete Event Title, Venue Name, Organizer Name, and Contact Email.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitPendingEvent({
        title,
        category,
        neighborhood,
        venueName,
        exactCrowdLocation,
        startDate,
        endDate,
        startTime,
        endTime,
        crowdLevel,
        expectedAttendance,
        organizer,
        contactEmail,
        contactPhone,
        imageFile,
        summary
      });

      setSubmittedRecord(result);
      resetForm();
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to submit event for approval. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmittedRecord(null);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Submit a Belagavi event for admin approval"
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
          maxWidth: 610,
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
                Post Event for Verification
              </h2>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.78)' }}>
                Saved to Supabase pending queue for community admin approval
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

        {submittedRecord ? (
          <div style={{ padding: '32px 24px', textAlign: 'center', display: 'grid', gap: 12 }}>
            <CheckCircle2 size={44} color="#10b981" style={{ marginInline: 'auto' }} />
            <h3 className="font-display" style={{ margin: 0, fontSize: '1.3rem' }}>
              Submitted for Admin Approval!
            </h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <strong>{submittedRecord.title}</strong> ({submittedRecord.timings}) has been saved in
              Supabase (<code>pending_events</code>) with status{' '}
              <strong style={{ color: 'var(--accent-magenta)' }}>pending</strong>. Once verified by
              our Belagavi moderators, it will appear in the live directory.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, paddingTop: 6 }}>
              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                style={{
                  padding: '9px 16px',
                  borderRadius: '9999px',
                  border: '1px solid var(--border-strong)',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  fontWeight: 600
                }}
              >
                Submit Another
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
                <label style={labelStyle}>Category *</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} style={inputStyle}>
                  {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Belagavi Area / Neighborhood *</label>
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
                <label style={labelStyle}>Exact Crowd Landmark</label>
                <input
                  type="text"
                  value={exactCrowdLocation}
                  onChange={(e) => setExactCrowdLocation(e.target.value)}
                  placeholder="e.g., Opposite RPD Cross East Gate"
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(125px, 1fr))', gap: 10 }}>
              <div>
                <label style={labelStyle}>Start Date *</label>
                <input
                  required
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>End Date *</label>
                <input
                  required
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Start Time *</label>
                <input
                  required
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>End Time *</label>
                <input
                  required
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
              <div>
                <label style={labelStyle}>Crowd Surge Level</label>
                <select value={crowdLevel} onChange={(e) => setCrowdLevel(e.target.value)} style={inputStyle}>
                  <option value="Low Crowd">Low Crowd</option>
                  <option value="Moderate">Moderate</option>
                  <option value="High Crowd">High Crowd</option>
                  <option value="Peak Surge">Peak Surge</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>Estimated Attendance</label>
                <input
                  type="text"
                  value={expectedAttendance}
                  onChange={(e) => setExpectedAttendance(e.target.value)}
                  placeholder="e.g., 2,000+ visitors"
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10 }}>
              <div>
                <label style={labelStyle}>Organizer / Mandal *</label>
                <input
                  required
                  type="text"
                  value={organizer}
                  onChange={(e) => setOrganizer(e.target.value)}
                  placeholder="e.g., Youth Cultural Club"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Organizer Email *</label>
                <input
                  required
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="contact@mandal.org"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Contact Phone</label>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Image Upload to Supabase Storage */}
            <div>
              <label style={labelStyle}>Event Poster / Venue Photo (Uploads to Supabase Storage)</label>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 14px',
                  borderRadius: 12,
                  border: '1.5px dashed var(--border-strong)',
                  background: 'var(--bg-subtle)',
                  cursor: 'pointer'
                }}
              >
                <ImagePlus size={20} color="var(--brand-violet-600)" />
                <div style={{ flex: 1, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {imageFile ? imageFile.name : 'Choose JPEG, PNG, or WebP photo (max 5 MB)'}
                </div>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
              </label>

              {imagePreview && (
                <div style={{ marginTop: 8, borderRadius: 12, overflow: 'hidden', maxHeight: 140 }}>
                  <img
                    src={imagePreview}
                    alt="Selected event preview"
                    style={{ width: '100%', height: 140, objectFit: 'cover' }}
                  />
                </div>
              )}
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

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                fontSize: '0.77rem',
                color: 'var(--text-muted)'
              }}
            >
              <ShieldCheck size={15} color="var(--accent-cyan-deep)" />
              <span>
                All submissions enter a verified <code>pending</code> queue before public listing.
              </span>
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
                {isSubmitting ? 'Uploading & Saving...' : 'Submit for Approval'}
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
  fontSize: '0.78rem',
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
