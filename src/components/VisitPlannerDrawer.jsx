import React from 'react';
import {
  Bookmark,
  CalendarPlus,
  Clock,
  MapPin,
  NotebookPen,
  Trash2,
  X
} from 'lucide-react';
import { downloadEventIcs } from '../utils/calendar';

export function VisitPlannerDrawer({
  isOpen,
  onClose,
  bookmarkedEvents,
  visitNotes,
  onUpdateNote,
  onRemoveBookmark,
  onClearAll,
  onSelectEvent
}) {
  if (!isOpen) return null;

  const sorted = [...bookmarkedEvents].sort((a, b) =>
    (a.startDateISO || '').localeCompare(b.startDateISO || '')
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="My Belagavi Visit Plan"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 65,
        background: 'rgba(17, 7, 38, 0.7)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        justifyContent: 'flex-end'
      }}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 440,
          height: '100%',
          background: 'var(--bg-card)',
          color: 'var(--text-primary)',
          borderLeft: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-12px 0 40px rgba(17, 7, 38, 0.35)'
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
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: '#1CE8D0', fontSize: '0.75rem', fontWeight: 700 }}>
              <Bookmark size={14} />
              PERSONAL ITINERARY
            </div>
            <h2 className="font-display" style={{ margin: '2px 0 0', fontSize: '1.25rem' }}>
              My Belagavi Visit Plan ({sorted.length})
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close visit plan"
            style={{
              width: 34,
              height: 34,
              borderRadius: '9999px',
              border: '1px solid rgba(255,255,255,0.24)',
              background: 'rgba(255,255,255,0.1)',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 18, display: 'grid', gap: 14, alignContent: 'start' }}>
          {sorted.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '44px 20px',
                borderRadius: 16,
                border: '1px dashed var(--border-strong)',
                background: 'var(--bg-subtle)'
              }}
            >
              <Bookmark size={32} color="var(--brand-violet-600)" style={{ marginInline: 'auto', marginBottom: 10 }} />
              <div className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: 6 }}>
                Your visit plan is empty
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Tap the bookmark icon on any Belagavi festival, college fest, or cultural sabha to
                track timings, crowd advisories, and personal meetup notes here.
              </p>
            </div>
          ) : (
            sorted.map((ev) => (
              <div
                key={ev.id}
                style={{
                  padding: 14,
                  borderRadius: 16,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-page)',
                  display: 'grid',
                  gap: 10
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                  <div>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.73rem',
                        fontWeight: 700,
                        color: 'var(--accent-magenta)'
                      }}
                    >
                      {ev.dateLabel}
                    </span>
                    <h3
                      className="font-display"
                      onClick={() => {
                        onClose();
                        onSelectEvent(ev);
                      }}
                      style={{
                        margin: '2px 0 4px',
                        fontSize: '1rem',
                        cursor: 'pointer'
                      }}
                    >
                      {ev.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(ev.id)}
                    aria-label={`Remove ${ev.title} from plan`}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-muted)',
                      padding: 4
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                <div style={{ display: 'grid', gap: 5, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Clock size={13} color="var(--brand-violet-600)" />
                    <span>{ev.timings}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                    <MapPin size={13} color="var(--accent-magenta)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>
                      {ev.venueName} · {ev.neighborhood}
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`note-${ev.id}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: 'var(--text-muted)',
                      marginBottom: 4
                    }}
                  >
                    <NotebookPen size={12} />
                    Arrival / Meetup Note
                  </label>
                  <input
                    id={`note-${ev.id}`}
                    type="text"
                    value={visitNotes[ev.id] || ''}
                    onChange={(e) => onUpdateNote(ev.id, e.target.value)}
                    placeholder="e.g., Park at Vaccine Depot gate at 5 PM..."
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: 10,
                      border: '1px solid var(--border-strong)',
                      background: 'var(--bg-card)',
                      color: 'var(--text-primary)',
                      fontSize: '0.82rem',
                      fontFamily: 'inherit'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => downloadEventIcs(ev)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '6px 11px',
                      borderRadius: '9999px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--bg-card)',
                      color: 'var(--text-primary)',
                      fontSize: '0.75rem',
                      fontWeight: 600
                    }}
                  >
                    <CalendarPlus size={13} />
                    Add to Calendar
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectEvent(ev);
                    }}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '9999px',
                      border: 'none',
                      background: 'var(--brand-violet-800)',
                      color: '#FFFFFF',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}
                  >
                    Open Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {sorted.length > 0 && (
          <div
            style={{
              padding: '14px 18px',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Saved locally in your browser
            </span>
            <button
              type="button"
              onClick={onClearAll}
              style={{
                padding: '7px 13px',
                borderRadius: '9999px',
                border: '1px solid var(--border-strong)',
                background: 'transparent',
                color: 'var(--text-secondary)',
                fontSize: '0.78rem',
                fontWeight: 600
              }}
            >
              Clear All
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
