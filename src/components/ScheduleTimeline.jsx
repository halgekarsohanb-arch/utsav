import React, { useMemo, useState } from 'react';
import { Bookmark, CalendarDays, Clock, MapPin } from 'lucide-react';

export function ScheduleTimeline({ events, bookmarkedIds, onToggleBookmark, onSelectEvent }) {
  const [selectedDay, setSelectedDay] = useState('all');

  const uniqueDates = useMemo(() => {
    const dates = Array.from(new Set(events.map((e) => e.startDateISO))).sort();
    return dates;
  }, [events]);

  const timelineSlots = useMemo(() => {
    const filtered =
      selectedDay === 'all' ? events : events.filter((ev) => ev.startDateISO === selectedDay);

    return filtered.flatMap((ev) =>
      (ev.schedule || []).map((slot, idx) => ({
        key: `${ev.id}-${idx}`,
        event: ev,
        dateLabel: ev.dateLabel,
        startDateISO: ev.startDateISO,
        time: slot.time,
        slotTitle: slot.title,
        spot: slot.spot
      }))
    );
  }, [events, selectedDay]);

  return (
    <section id="schedule" style={{ paddingBlock: '52px' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 16,
            marginBottom: 22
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
                color: 'var(--brand-violet-600)',
                marginBottom: 6
              }}
            >
              <CalendarDays size={14} />
              Master Cultural &amp; Procession Timetable
            </span>
            <h2 className="font-display" style={{ margin: 0, fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>
              Event Timings &amp; Stage Schedule
            </h2>
          </div>

          <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', maxWidth: '100%' }}>
            <button
              type="button"
              onClick={() => setSelectedDay('all')}
              style={{
                padding: '7px 14px',
                borderRadius: '9999px',
                border:
                  selectedDay === 'all'
                    ? '1px solid var(--brand-violet-800)'
                    : '1px solid var(--border-strong)',
                background: selectedDay === 'all' ? 'var(--brand-violet-800)' : 'var(--bg-card)',
                color: selectedDay === 'all' ? '#FFFFFF' : 'var(--text-primary)',
                fontWeight: 700,
                fontSize: '0.8rem',
                whiteSpace: 'nowrap'
              }}
            >
              All Upcoming Days
            </button>
            {uniqueDates.map((iso) => (
              <button
                key={iso}
                type="button"
                onClick={() => setSelectedDay(iso)}
                className="font-mono"
                style={{
                  padding: '7px 13px',
                  borderRadius: '9999px',
                  border:
                    selectedDay === iso
                      ? '1px solid var(--brand-violet-800)'
                      : '1px solid var(--border-strong)',
                  background: selectedDay === iso ? 'var(--brand-violet-800)' : 'var(--bg-card)',
                  color: selectedDay === iso ? '#FFFFFF' : 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '0.78rem',
                  whiteSpace: 'nowrap'
                }}
              >
                {iso}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          {timelineSlots.slice(0, 12).map((item, idx) => {
            const saved = bookmarkedIds.includes(item.event.id);
            return (
              <div
                key={item.key}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  alignItems: 'center',
                  gap: 12,
                  padding: '15px 20px',
                  borderTop: idx === 0 ? 'none' : '1px solid var(--border-subtle)',
                  background: idx % 2 === 1 ? 'var(--bg-page)' : 'transparent'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    className="font-mono"
                    style={{
                      padding: '5px 10px',
                      borderRadius: 8,
                      background: 'var(--brand-violet-100)',
                      color: 'var(--brand-violet-800)',
                      fontSize: '0.8rem',
                      fontWeight: 700
                    }}
                  >
                    {item.time}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {item.dateLabel}
                  </span>
                </div>

                <div>
                  <div
                    onClick={() => onSelectEvent(item.event)}
                    style={{
                      fontWeight: 700,
                      fontSize: '0.94rem',
                      color: 'var(--text-primary)',
                      cursor: 'pointer'
                    }}
                  >
                    {item.slotTitle}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--brand-violet-600)', fontWeight: 600 }}>
                    {item.event.title}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.83rem',
                    color: 'var(--text-secondary)'
                  }}
                >
                  <MapPin size={14} color="var(--accent-magenta)" style={{ flexShrink: 0 }} />
                  <span>
                    {item.spot} ({item.event.neighborhood})
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(item.event.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '6px 12px',
                      borderRadius: '9999px',
                      border: saved
                        ? '1px solid var(--accent-cyan-deep)'
                        : '1px solid var(--border-strong)',
                      background: saved ? 'var(--accent-cyan-soft)' : 'var(--bg-card)',
                      color: saved ? 'var(--accent-cyan-deep)' : 'var(--text-primary)',
                      fontSize: '0.78rem',
                      fontWeight: 700
                    }}
                  >
                    <Bookmark size={13} fill={saved ? 'currentColor' : 'none'} />
                    {saved ? 'In Plan' : 'Save'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectEvent(item.event)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '9999px',
                      border: 'none',
                      background: 'var(--brand-violet-800)',
                      color: '#FFFFFF',
                      fontSize: '0.78rem',
                      fontWeight: 700
                    }}
                  >
                    Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
