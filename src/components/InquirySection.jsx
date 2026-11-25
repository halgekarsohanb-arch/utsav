import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { NEIGHBORHOODS } from '../data/belagaviEvents';
import { submitInquiry } from '../lib/supabase';

const INQUIRY_TYPES = [
  'General Question',
  'Event Correction / Timing Update',
  'Stall / Vendor Inquiry',
  'Volunteer / Mandal Coordination',
  'Media & Sponsorship'
];

export function InquirySection({ events, preselectedEventSlug = '' }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [neighborhood, setNeighborhood] = useState('Tilakwadi');
  const [inquiryType, setInquiryType] = useState('General Question');
  const [relatedEventSlug, setRelatedEventSlug] = useState(preselectedEventSlug);
  const [preferredContact, setPreferredContact] = useState('Email');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    if (preselectedEventSlug) {
      setRelatedEventSlug(preselectedEventSlug);
      setInquiryType('Event Correction / Timing Update');
    }
  }, [preselectedEventSlug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2 || email.trim().length < 5 || message.trim().length < 5) {
      setErrorMsg('Please fill in your full name, valid email, and inquiry message.');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitInquiry({
        fullName,
        email,
        phone,
        neighborhood,
        inquiryType,
        relatedEventSlug,
        preferredContact,
        subject: subject.trim() || `${inquiryType} — Belagavi Utsav`,
        message
      });

      setSubmittedRecord({
        fullName: fullName.trim(),
        inquiryType,
        subject: subject.trim() || inquiryType
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
      setRelatedEventSlug('');
    } catch (err) {
      setErrorMsg(
        err?.message || 'Unable to submit your inquiry right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="inquiries"
      style={{
        paddingBlock: '56px',
        background: 'var(--bg-page)',
        borderTop: '1px solid var(--border-subtle)'
      }}
    >
      <div className="container">
        <div className="crowd-split" style={{ alignItems: 'start' }}>
          {/* Left Info Column */}
          <div style={{ display: 'grid', gap: 18 }}>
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
                  color: 'var(--accent-magenta)',
                  marginBottom: 6
                }}
              >
                <MessageSquare size={14} />
                Belagavi Community Desk
              </span>
              <h2
                className="font-display"
                style={{ margin: '0 0 10px', fontSize: 'clamp(1.55rem, 2.8vw, 2.15rem)' }}
              >
                Inquiries, Stall Bookings &amp; Schedule Updates
              </h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: 520 }}>
                Have a question about Belagavi procession timings, want to book a kunda/craft stall
                at Vaccine Depot or Kapileshwar Jatra, or need to correct a venue detail? Send an
                inquiry straight to our community coordination desk.
              </p>
            </div>

            <div style={{ display: 'grid', gap: 12 }}>
              <div style={infoCardStyle}>
                <Sparkles size={18} color="var(--brand-violet-600)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    Mandal &amp; College Fest Organizers
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Submit route maps, stage lineups, or volunteer callouts so residents get exact
                    crowd guidance.
                  </div>
                </div>
              </div>

              <div style={infoCardStyle}>
                <Mail size={18} color="var(--accent-magenta)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    Local Vendors &amp; Artisan Stalls
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Inquire about seasonal food, khadi, or handicraft spaces at Tilakwadi,
                    Shahapur, and Suvarna Soudha melas.
                  </div>
                </div>
              </div>

              <div style={infoCardStyle}>
                <ShieldCheck size={18} color="var(--accent-cyan-deep)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    Private &amp; Secure Submission
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Every inquiry is saved securely in our Supabase backend and kept private for
                    coordinator follow-up.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: 24,
              boxShadow: 'var(--shadow-md)'
            }}
          >
            {submittedRecord ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '28px 16px',
                  display: 'grid',
                  gap: 12
                }}
              >
                <CheckCircle2
                  size={44}
                  color="#10b981"
                  style={{ marginInline: 'auto' }}
                />
                <h3 className="font-display" style={{ margin: 0, fontSize: '1.35rem' }}>
                  Inquiry Saved Successfully!
                </h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Thank you, <strong>{submittedRecord.fullName}</strong>. Your{' '}
                  <strong>{submittedRecord.inquiryType}</strong> (“{submittedRecord.subject}”) has
                  been recorded in our Supabase database for Belagavi coordinators to review.
                </p>
                <div style={{ paddingTop: 6 }}>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    style={{
                      padding: '10px 20px',
                      borderRadius: '9999px',
                      border: 'none',
                      background: 'var(--brand-violet-800)',
                      color: '#FFFFFF',
                      fontWeight: 700,
                      fontSize: '0.88rem'
                    }}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 13 }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                    gap: 12
                  }}
                >
                  <div>
                    <label htmlFor="inq-name" style={labelStyle}>
                      Full Name *
                    </label>
                    <input
                      id="inq-name"
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Aarav Patil"
                      style={fieldStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="inq-email" style={labelStyle}>
                      Email Address *
                    </label>
                    <input
                      id="inq-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@example.com"
                      style={fieldStyle}
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                    gap: 12
                  }}
                >
                  <div>
                    <label htmlFor="inq-phone" style={labelStyle}>
                      Phone / WhatsApp
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Phone
                        size={14}
                        style={{
                          position: 'absolute',
                          left: 12,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: 'var(--text-muted)'
                        }}
                      />
                      <input
                        id="inq-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        style={{ ...fieldStyle, paddingLeft: 34 }}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inq-area" style={labelStyle}>
                      Neighborhood / Area
                    </label>
                    <select
                      id="inq-area"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      style={fieldStyle}
                    >
                      {NEIGHBORHOODS.filter((n) => n !== 'All Areas').map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                      <option value="Other / Visitor">Other / Outside Belagavi</option>
                    </select>
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                    gap: 12
                  }}
                >
                  <div>
                    <label htmlFor="inq-type" style={labelStyle}>
                      Inquiry Type
                    </label>
                    <select
                      id="inq-type"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      style={fieldStyle}
                    >
                      {INQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inq-contact" style={labelStyle}>
                      Preferred Reply Channel
                    </label>
                    <select
                      id="inq-contact"
                      value={preferredContact}
                      onChange={(e) => setPreferredContact(e.target.value)}
                      style={fieldStyle}
                    >
                      <option value="Email">Email</option>
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Phone Call">Phone Call</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-event" style={labelStyle}>
                    Related Event (Optional)
                  </label>
                  <select
                    id="inq-event"
                    value={relatedEventSlug}
                    onChange={(e) => setRelatedEventSlug(e.target.value)}
                    style={fieldStyle}
                  >
                    <option value="">General / Not tied to a specific event</option>
                    {events.map((ev) => (
                      <option key={ev.id} value={ev.id}>
                        {ev.title} ({ev.neighborhood})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inq-subject" style={labelStyle}>
                    Subject *
                  </label>
                  <input
                    id="inq-subject"
                    required
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Requesting Kunda stall space at Vaccine Depot Mela"
                    style={fieldStyle}
                  />
                </div>

                <div>
                  <label htmlFor="inq-message" style={labelStyle}>
                    Message / Details *
                  </label>
                  <textarea
                    id="inq-message"
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your questions, timing updates, crowd alerts, or coordination details..."
                    style={{ ...fieldStyle, resize: 'vertical' }}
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

                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '12px 20px',
                    borderRadius: '9999px',
                    border: 'none',
                    background: 'var(--brand-violet-800)',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    opacity: isSubmitting ? 0.7 : 1
                  }}
                >
                  <Send size={15} />
                  {isSubmitting ? 'Saving to Supabase...' : 'Submit Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const infoCardStyle = {
  padding: '13px 15px',
  borderRadius: 14,
  background: 'var(--bg-subtle)',
  border: '1px solid var(--border-subtle)',
  display: 'flex',
  gap: 11,
  alignItems: 'flex-start'
};

const labelStyle = {
  display: 'block',
  fontSize: '0.78rem',
  fontWeight: 700,
  marginBottom: 4,
  color: 'var(--text-primary)'
};

const fieldStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 12,
  border: '1px solid var(--border-strong)',
  background: 'var(--bg-page)',
  color: 'var(--text-primary)',
  fontSize: '0.88rem',
  fontFamily: 'inherit'
};
