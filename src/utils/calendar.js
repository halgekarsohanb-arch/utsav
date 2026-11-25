export function downloadEventIcs(event) {
  const dateCompact = (event.startDateISO || '2026-11-28').replaceAll('-', '');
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

export function getCrowdBadgeStyle(level) {
  switch (level) {
    case 'Peak Surge':
      return {
        bg: 'var(--accent-magenta-soft)',
        color: '#c81e7c',
        border: 'rgba(232, 69, 166, 0.35)'
      };
    case 'High Crowd':
      return {
        bg: 'var(--accent-amber-soft)',
        color: '#b45309',
        border: 'rgba(245, 158, 11, 0.35)'
      };
    case 'Moderate':
      return {
        bg: 'var(--brand-violet-100)',
        color: '#5b34a8',
        border: 'rgba(99, 62, 178, 0.28)'
      };
    default:
      return {
        bg: 'var(--accent-cyan-soft)',
        color: '#0b6b61',
        border: 'rgba(28, 232, 208, 0.4)'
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
