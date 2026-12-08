import React, { useMemo, useState } from 'react';
import { Bookmark, CalendarDays, MapPin } from 'lucide-react';
import { formatHumanScheduleDate, parseTimeToMinutes } from '../utils/calendar';

export function ScheduleTimeline({
  events,
  bookmarkedIds,
  onToggleBookmark,
  onSelectEvent,
  lang,
  t
}) {
  const [selectedDay, setSelectedDay] = useState('all');

  const { uniqueDates, dateEventCounts } = useMemo(() => {
    const counts = {};
    for (const ev of events) {
      if (!ev.startDateISO) continue;
      counts[ev.startDateISO] = (counts[ev.startDateISO] || 0) + 1;
    }
    return {
      uniqueDates: Object.keys(counts).sort(),
      dateEventCounts: counts
    };
  }, [events]);

  const timelineSlots = useMemo(() => {
    const filtered =
      selectedDay === 'all' ? events : events.filter((ev) => ev.startDateISO === selectedDay);

    return filtered
      .flatMap((ev) =>
        (ev.schedule || []).map((slot, idx) => ({
          key: `${ev.id}-${idx}`,
          event: ev,
          dateLabel: ev.dateLabel,
          humanDate: formatHumanScheduleDate(ev.startDateISO, lang),
          startDateISO: ev.startDateISO,
          time: slot.time,
          timeSort: parseTimeToMinutes(slot.time) ?? 0,
          slotTitle: slot.title,
          spot: slot.spot
        }))
      )
      .sort((a, b) => {
        const d = (a.startDateISO || '').localeCompare(b.startDateISO || '');
        if (d !== 0) return d;
        return a.timeSort - b.timeSort;
      });
  }, [events, selectedDay, lang]);

  return (
    <section id="schedule" style={{ paddingBlock: '52px', background: 'transparent' }}>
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
              {t.scheduleEyebrow}
            </span>
            <h2 className="font-display" style={{ margin: 0, fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>
              {t.scheduleTitle}
            </h2>
          </div>

          <div
            className="no-scrollbar"
            style={{ display: 'flex', gap: 8, overflowX: 'auto', maxWidth: '100%', paddingBottom: 2 }}
          >
            <button
              type="button"
              onClick={() => setSelectedDay('all')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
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
              <span>{t.allUpcomingDays}</span>
              <span
                style={{
                  padding: '1px 7px',
                  borderRadius: '9999px',
                  fontSize: '0.71rem',
                  fontWeight: 800,
                  background: selectedDay === 'all' ? 'rgba(255,255,255,0.18)' : 'var(--bg-subtle)',
                  color: selectedDay === 'all' ? '#1CE8D0' : 'var(--text-muted)'
                }}
              >
                {events.length}
              </span>
            </button>
            {uniqueDates.map((iso) => {
              const label = formatHumanScheduleDate(iso, lang);
              const count = dateEventCounts[iso] || 0;
              const isSelected = selectedDay === iso;
              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => setSelectedDay(iso)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '7px 14px',
                    borderRadius: '9999px',
                    border: isSelected
                      ? '1px solid var(--brand-violet-800)'
                      : '1px solid var(--border-strong)',
                    background: isSelected ? 'var(--brand-violet-800)' : 'var(--bg-card)',
                    color: isSelected ? '#FFFFFF' : 'var(--text-primary)',
                    fontWeight: isSelected ? 700 : 600,
                    fontSize: '0.8rem',
                    whiteSpace: 'nowrap'
                  }}
                >
                  <span>{label}</span>
                  <span
                    style={{
                      padding: '1px 7px',
                      borderRadius: '9999px',
                      fontSize: '0.71rem',
                      fontWeight: 800,
                      background: isSelected ? 'rgba(255,255,255,0.18)' : 'var(--bg-subtle)',
                      color: isSelected ? '#1CE8D0' : 'var(--text-muted)'
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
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
          {(selectedDay === 'all' ? timelineSlots.slice(0, 14) : timelineSlots).map((item, idx) => {
            const saved = bookmarkedIds.includes(item.event.id);
            const evTitle =
              lang === 'kn' ? item.event.titleKn || item.event.title : item.event.title;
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
                  background: idx % 2 === 1 ? 'var(--bg-subtle)' : 'transparent'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span
                    className="font-mono"
                    style={{
                      padding: '5px 10px',
                      borderRadius: 8,
                      background: 'var(--brand-violet-100)',
                      color: 'var(--brand-violet-700)',
                      fontSize: '0.8rem',
                      fontWeight: 700
                    }}
                  >
                    {item.time}
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    {item.humanDate}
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
                    {evTitle}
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
                    {saved ? t.inPlanBtn : t.addToPlanBtn || t.saveBtn}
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
                    {t.detailsBtn}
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
