import React, { useMemo } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CalendarDays,
  CalendarPlus,
  Clock,
  MapPin,
  MessageCircle,
  NotebookPen,
  Trash2,
  X
} from 'lucide-react';
import {
  buildWhatsAppPlanUrl,
  downloadEventIcs,
  findOverlappingEventIds,
  groupEventsByDate,
  parseTimeToMinutes
} from '../utils/calendar';

export function VisitPlannerDrawer({
  isOpen,
  onClose,
  bookmarkedEvents,
  visitNotes,
  onUpdateNote,
  onRemoveBookmark,
  onClearAll,
  onSelectEvent,
  lang,
  t
}) {
  const sorted = useMemo(() => {
    return [...bookmarkedEvents].sort((a, b) => {
      const dateCmp = (a.startDateISO || '').localeCompare(b.startDateISO || '');
      if (dateCmp !== 0) return dateCmp;
      const aMin =
        parseTimeToMinutes(a.startTime) ??
        parseTimeToMinutes((a.timings || '').split(/–|-/)[0]) ??
        0;
      const bMin =
        parseTimeToMinutes(b.startTime) ??
        parseTimeToMinutes((b.timings || '').split(/–|-/)[0]) ??
        0;
      return aMin - bMin;
    });
  }, [bookmarkedEvents]);

  const overlappingIds = useMemo(() => findOverlappingEventIds(sorted), [sorted]);
  const dateGroups = useMemo(() => groupEventsByDate(sorted, lang), [sorted, lang]);
  const whatsappUrl = useMemo(
    () => buildWhatsAppPlanUrl(sorted, visitNotes, lang),
    [sorted, visitNotes, lang]
  );

  if (!isOpen) return null;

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
        background: 'rgba(17, 7, 38, 0.72)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        justifyContent: 'flex-end'
      }}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 460,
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
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                color: '#1CE8D0',
                fontSize: '0.75rem',
                fontWeight: 700
              }}
            >
              <Bookmark size={14} />
              {t.plannerEyebrow}
            </div>
            <h2 className="font-display" style={{ margin: '2px 0 0', fontSize: '1.25rem' }}>
              {t.plannerTitle} ({sorted.length})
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

        {/* Overlap Global Banner */}
        {overlappingIds.size > 0 && (
          <div
            style={{
              padding: '10px 18px',
              background: 'var(--accent-amber-soft)',
              borderBottom: '1px solid rgba(245, 158, 11, 0.35)',
              color: '#92400e',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 9,
              fontSize: '0.8rem',
              fontWeight: 600
            }}
          >
            <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>{t.overlapWarning}:</strong> {t.overlapDesc}
            </div>
          </div>
        )}

        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: 18,
            display: 'grid',
            gap: 14,
            alignContent: 'start'
          }}
        >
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
              <Bookmark
                size={32}
                color="var(--brand-violet-600)"
                style={{ marginInline: 'auto', marginBottom: 10 }}
              />
              <div className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: 6 }}>
                {t.plannerEmptyTitle}
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {t.plannerEmptyDesc}
              </p>
            </div>
          ) : (
            dateGroups.map((group) => (
              <div key={group.dateISO} style={{ display: 'grid', gap: 10 }}>
                {/* Date Header Bar */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    padding: '8px 12px',
                    borderRadius: 12,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-strong)'
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      fontWeight: 800,
                      fontSize: '0.84rem',
                      color: 'var(--text-primary)'
                    }}
                  >
                    <CalendarDays size={15} color="var(--brand-violet-600)" />
                    <span>{group.dateLabel}</span>
                  </div>
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '9999px',
                      background: 'var(--brand-violet-800)',
                      color: '#1CE8D0',
                      fontSize: '0.72rem',
                      fontWeight: 700
                    }}
                  >
                    {group.events.length}{' '}
                    {group.events.length === 1
                      ? t.plannerDateEventSingular || 'event'
                      : t.plannerDateEventPlural || 'events'}
                  </span>
                </div>

                {group.events.map((ev) => {
                  const hasOverlap = overlappingIds.has(ev.id);
                  const displayTitle = lang === 'kn' ? ev.titleKn || ev.title : ev.title;
                  return (
                    <div
                      key={ev.id}
                      style={{
                        padding: 14,
                        borderRadius: 16,
                        border: hasOverlap
                          ? '1.5px solid #f59e0b'
                          : '1px solid var(--border-subtle)',
                        background: 'var(--bg-page)',
                        display: 'grid',
                        gap: 10
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          gap: 10
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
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
                            {hasOverlap && (
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 4,
                                  padding: '2px 8px',
                                  borderRadius: '9999px',
                                  background: 'var(--accent-amber-soft)',
                                  color: '#b45309',
                                  fontSize: '0.7rem',
                                  fontWeight: 700
                                }}
                              >
                                <AlertTriangle size={11} />
                                {t.plannerOverlapBadge || 'Overlap'}
                              </span>
                            )}
                          </div>
                          <h3
                            className="font-display"
                            onClick={() => {
                              onClose();
                              onSelectEvent(ev);
                            }}
                            style={{
                              margin: '3px 0 4px',
                              fontSize: '1rem',
                              cursor: 'pointer'
                            }}
                          >
                            {displayTitle}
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
                          <span className="font-mono" style={{ fontSize: '0.77rem' }}>{ev.timings}</span>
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
                          {t.plannerNoteLabel || 'Arrival / Meetup Note'}
                        </label>
                        <input
                          id={`note-${ev.id}`}
                          type="text"
                          value={visitNotes[ev.id] || ''}
                          onChange={(e) => onUpdateNote(ev.id, e.target.value)}
                          placeholder={t.plannerNotePlaceholder || 'e.g., Park at Vaccine Depot gate at 5 PM...'}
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
                          .ICS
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
                          {t.detailsBtn}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {sorted.length > 0 && (
          <div
            style={{
              padding: '14px 18px',
              borderTop: '1px solid var(--border-subtle)',
              background: 'var(--bg-subtle)',
              display: 'grid',
              gap: 10
            }}
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: '11px 16px',
                borderRadius: '9999px',
                background: '#16a34a',
                color: '#FFFFFF',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '0.88rem',
                boxShadow: '0 6px 18px rgba(22, 163, 74, 0.25)'
              }}
            >
              <MessageCircle size={17} />
              {t.shareWhatsApp}
            </a>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                {t.plannerFooterHint || 'Grouped date-by-date · Saved locally'}
              </span>
              <button
                type="button"
                onClick={onClearAll}
                style={{
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.76rem',
                  fontWeight: 600
                }}
              >
                {t.clearAll}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
