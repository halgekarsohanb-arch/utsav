export function parseLocalISODate(isoStr) {
  if (!isoStr) return null;
  const parts = isoStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

export function startOfLocalDay(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/**
 * Parses a time string such as "4:30 PM" or "16:30" into minutes since midnight.
 */
export function parseTimeToMinutes(timeStr) {
  if (!timeStr) return null;
  const cleaned = timeStr.trim();
  const ampmMatch = cleaned.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (ampmMatch) {
    let hours = parseInt(ampmMatch[1], 10);
    const mins = parseInt(ampmMatch[2], 10);
    const period = ampmMatch[3].toUpperCase();
    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
    return hours * 60 + mins;
  }
  const h24Match = cleaned.match(/^(\d{1,2}):(\d{2})$/);
  if (h24Match) {
    return parseInt(h24Match[1], 10) * 60 + parseInt(h24Match[2], 10);
  }
  return null;
}

/**
 * Extracts [startMinutes, endMinutes] from either explicit fields or "4:30 PM – 11:30 PM".
 */
export function getEventTimeWindowMinutes(event) {
  const explicitStart = parseTimeToMinutes(event.startTime);
  const explicitEnd = parseTimeToMinutes(event.endTime);
  if (explicitStart !== null && explicitEnd !== null) {
    return [explicitStart, explicitEnd];
  }
  const parts = (event.timings || '').split(/–|-|to/i);
  const start = parseTimeToMinutes(parts[0]) ?? 9 * 60;
  const end = parseTimeToMinutes(parts[1]) ?? Math.min(23 * 60 + 59, start + 180);
  return [start, end >= start ? end : 23 * 60 + 59];
}

/**
 * Dynamically calculates event status relative to the user's current local date/time.
 * Always resolves to: 'Live Now' | 'Upcoming' | 'Completed'
 */
export function computeDynamicEventStatus(event, now = new Date()) {
  const startDate = parseLocalISODate(event.startDateISO);
  if (!startDate) {
    if (event.status === 'Completed' || event.status === 'Live Now') return event.status;
    return 'Upcoming';
  }

  const endDate = parseLocalISODate(event.endDateISO || event.startDateISO) || startDate;
  const [startMin, endMin] = getEventTimeWindowMinutes(event);

  const eventStart = new Date(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate(),
    Math.floor(startMin / 60),
    startMin % 60
  );
  const eventEnd = new Date(
    endDate.getFullYear(),
    endDate.getMonth(),
    endDate.getDate(),
    Math.floor(endMin / 60),
    endMin % 60
  );

  if (now > eventEnd) {
    return 'Completed';
  }

  if (now >= eventStart) {
    return 'Live Now';
  }

  return 'Upcoming';
}

/**
 * Returns a relative countdown label for Upcoming events ("Starts Today", "Tomorrow", "In X days").
 */
export function getUpcomingCountdownLabel(event, lang = 'en', now = new Date()) {
  const status = event.dynamicStatus || computeDynamicEventStatus(event, now);
  if (status !== 'Upcoming') return null;

  const startDate = parseLocalISODate(event.startDateISO);
  if (!startDate) return null;

  const today = startOfLocalDay(now);
  const diffDays = Math.round((startDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) {
    return lang === 'kn' ? 'ಇಂದು ಪ್ರಾರಂಭ' : 'Starts Today';
  }
  if (diffDays === 1) {
    return lang === 'kn' ? 'ನಾಳೆ' : 'Tomorrow';
  }
  return lang === 'kn' ? `${diffDays} ದಿನಗಳಲ್ಲಿ` : `In ${diffDays} days`;
}

/**
 * Groups sorted events chronologically by startDateISO for date-by-date UI and WhatsApp export.
 */
export function groupEventsByDate(sortedEvents, lang = 'en', now = new Date()) {
  const groups = [];
  const byKey = new Map();

  for (const ev of sortedEvents) {
    const key = ev.startDateISO || 'unscheduled';
    if (!byKey.has(key)) {
      const group = {
        dateISO: key,
        dateLabel: ev.startDateISO
          ? formatHumanScheduleDate(ev.startDateISO, lang, now)
          : ev.dateLabel || (lang === 'kn' ? 'ದಿನಾಂಕ ನಿಗದಿಯಾಗಿಲ್ಲ' : 'Flexible Date'),
        events: []
      };
      byKey.set(key, group);
      groups.push(group);
    }
    byKey.get(key).events.push(ev);
  }

  return groups;
}

/**
 * Formats an ISO date ("2026-11-30") into human-readable pill label ("Today · Nov 30", "Tomorrow · Dec 1", or "Fri, Dec 4").
 */
export function formatHumanScheduleDate(isoStr, lang = 'en', now = new Date()) {
  const date = parseLocalISODate(isoStr);
  if (!date) return isoStr;

  const today = startOfLocalDay(now);
  const diffDays = Math.round((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  const shortFormatted = date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  if (diffDays === 0) {
    return lang === 'kn' ? `ಇಂದು (${shortFormatted})` : `Today · ${shortFormatted}`;
  }
  if (diffDays === 1) {
    return lang === 'kn' ? `ನಾಳೆ (${shortFormatted})` : `Tomorrow · ${shortFormatted}`;
  }
  return shortFormatted;
}

/**
 * Detects overlapping events in a sorted visit plan list. Returns a Set of overlapping event IDs.
 */
export function findOverlappingEventIds(sortedEvents) {
  const overlapping = new Set();
  for (let i = 0; i < sortedEvents.length; i += 1) {
    for (let j = i + 1; j < sortedEvents.length; j += 1) {
      const a = sortedEvents[i];
      const b = sortedEvents[j];
      const aStartD = parseLocalISODate(a.startDateISO);
      const aEndD = parseLocalISODate(a.endDateISO || a.startDateISO);
      const bStartD = parseLocalISODate(b.startDateISO);
      const bEndD = parseLocalISODate(b.endDateISO || b.startDateISO);

      if (!aStartD || !aEndD || !bStartD || !bEndD) continue;

      const datesOverlap = aStartD <= bEndD && bStartD <= aEndD;
      if (!datesOverlap) continue;

      const [aStartM, aEndM] = getEventTimeWindowMinutes(a);
      const [bStartM, bEndM] = getEventTimeWindowMinutes(b);
      if (aStartM < bEndM && bStartM < aEndM) {
        overlapping.add(a.id);
        overlapping.add(b.id);
      }
    }
  }
  return overlapping;
}

export function buildWhatsAppPlanUrl(sortedEvents, visitNotes = {}, lang = 'en') {
  const lines = [
    '*utsav · Belagavi Visit Plan*',
    'Here is my date-by-date Belagavi festival & event itinerary:',
    ''
  ];

  const dateGroups = groupEventsByDate(sortedEvents, lang);

  dateGroups.forEach((group) => {
    lines.push(`📅 *${group.dateLabel}* (${group.events.length})`);
    group.events.forEach((ev, idx) => {
      const mapUrl = getGoogleMapsUrl(ev);
      lines.push(`  ${idx + 1}. *${ev.title}*`);
      lines.push(`     ⏰ ${ev.timings}`);
      lines.push(`     📍 ${ev.venueName}, ${ev.neighborhood}`);
      lines.push(`     🗺️ ${mapUrl}`);
      if (visitNotes[ev.id]) {
        lines.push(`     📝 Note: ${visitNotes[ev.id]}`);
      }
    });
    lines.push('');
  });

  lines.push('Planned via utsav · Belagavi Local Events Hub');
  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function downloadEventIcs(event) {
  const dateCompact = (event.startDateISO || '2026-11-30').replaceAll('-', '');
  const uid = `${event.id}@belagavi-utsav.local`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//utsav Belagavi//Local Events Hub//EN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dateCompact}T120000Z`,
    `DTSTART;VALUE=DATE:${dateCompact}`,
    `SUMMARY:${event.title}`,
    `LOCATION:${event.venueName}, ${event.neighborhood}, Belagavi`,
    `DESCRIPTION:${event.timings} | ${event.exactCrowdLocation} | ${event.summary}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function normalizeCrowdLevel(level) {
  if (level === 'Smooth' || level === 'Low Crowd') return 'Low Crowd';
  return level || 'Moderate';
}

export function getCrowdBadgeStyle(level) {
  const normalized = normalizeCrowdLevel(level);
  switch (normalized) {
    case 'Peak Surge':
    case 'Extreme':
      return {
        bg: 'var(--accent-magenta-soft)',
        color: '#c81e7c',
        border: 'rgba(232, 69, 166, 0.38)',
        hex: '#E845A6'
      };
    case 'High Crowd':
    case 'Very High':
    case 'High':
      return {
        bg: 'var(--accent-amber-soft)',
        color: '#b45309',
        border: 'rgba(245, 158, 11, 0.38)',
        hex: '#F59E0B'
      };
    case 'Moderate':
      return {
        bg: 'var(--brand-violet-100)',
        color: '#5b34a8',
        border: 'rgba(99, 62, 178, 0.3)',
        hex: '#7C3AED'
      };
    default:
      return {
        bg: 'var(--accent-cyan-soft)',
        color: '#0b6b61',
        border: 'rgba(28, 232, 208, 0.42)',
        hex: '#1CE8D0'
      };
  }
}

export function getGoogleMapsUrl(event) {
  if (event?.coordinates?.lat && event?.coordinates?.lng) {
    return `https://www.google.com/maps/search/?api=1&query=${event.coordinates.lat},${event.coordinates.lng}`;
  }
  const q = encodeURIComponent(`${event.venueName}, ${event.neighborhood}, Belagavi, Karnataka`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}
