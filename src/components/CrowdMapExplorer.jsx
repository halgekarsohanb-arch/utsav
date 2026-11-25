import React, { useState } from 'react';
import {
  Bus,
  Car,
  Compass,
  ExternalLink,
  MapPin,
  Navigation,
  Users
} from 'lucide-react';
import { BELAGAVI_CROWD_ZONES } from '../data/belagaviEvents';
import { getCrowdBadgeStyle, getGoogleMapsUrl } from '../utils/calendar';

export function CrowdMapExplorer({ events, onSelectEvent }) {
  const [selectedZoneId, setSelectedZoneId] = useState(BELAGAVI_CROWD_ZONES[1].id);
  const activeZone =
    BELAGAVI_CROWD_ZONES.find((z) => z.id === selectedZoneId) || BELAGAVI_CROWD_ZONES[0];

  const zoneEvents = events.filter((ev) => ev.zoneId === activeZone.id);
  const badgeStyle = getCrowdBadgeStyle(activeZone.crowdLevel);

  return (
    <section
      id="crowd-map"
      style={{
        paddingBlock: '48px',
        background: 'var(--bg-subtle)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 16,
            marginBottom: 24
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
                color: 'var(--accent-magenta)',
                marginBottom: 6
              }}
            >
              <Navigation size={14} />
              Exact Crowd Locations &amp; Transit Radar
            </span>
            <h2 className="font-display" style={{ margin: 0, fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>
              Belagavi Crowd Zones &amp; Gathering Spots
            </h2>
          </div>

          <p style={{ margin: 0, maxWidth: 460, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Tap any pin across Belagavi’s neighborhoods to inspect live crowd density, procession
            corridors, parking zones, and active events at that exact location.
          </p>
        </div>

        <div className="crowd-split">
          {/* Interactive Stylized Schematic Map of Belagavi */}
          <div
            className="hero-canvas"
            style={{
              borderRadius: 'var(--radius-lg)',
              padding: 20,
              minHeight: 410,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid rgba(255,255,255,0.14)'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
                position: 'relative',
                zIndex: 2
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#FFFFFF' }}>
                <Compass size={17} color="#1CE8D0" />
                <span className="font-display" style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                  Belagavi City Schematic Map
                </span>
              </div>
              <div style={{ display: 'flex', gap: 10, fontSize: '0.73rem', color: 'rgba(255,255,255,0.8)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#E845A6' }} />
                  Peak Surge
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#F59E0B' }} />
                  High Crowd
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#1CE8D0' }} />
                  Moderate / Smooth
                </span>
              </div>
            </div>

            {/* Interactive SVG Map Canvas */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 310,
                marginBlock: 12,
                borderRadius: 16,
                background: 'rgba(17, 7, 38, 0.55)',
                border: '1px solid rgba(255,255,255,0.12)',
                overflow: 'hidden'
              }}
            >
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
              >
                {/* Grid */}
                <defs>
                  <pattern id="bgmGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path
                      d="M 10 0 L 0 0 0 10"
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="0.3"
                    />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#bgmGrid)" />

                {/* NH-48 Highway */}
                <path
                  d="M 68 0 Q 74 42 84 100"
                  fill="none"
                  stroke="rgba(28, 232, 208, 0.28)"
                  strokeWidth="1.2"
                  strokeDasharray="2 1.5"
                />
                {/* Khanapur Road */}
                <path
                  d="M 48 38 L 42 66 L 26 98"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="0.9"
                />
                {/* Kirloskar & Kapileshwar Axis */}
                <path
                  d="M 52 38 L 56 54 L 68 84"
                  fill="none"
                  stroke="rgba(232, 69, 166, 0.35)"
                  strokeWidth="1.1"
                />
                {/* Club Road / Nehru Nagar */}
                <path
                  d="M 18 24 Q 44 26 78 34"
                  fill="none"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="0.8"
                />
                {/* Kille Lake */}
                <ellipse
                  cx="55"
                  cy="37"
                  rx="4.2"
                  ry="2.6"
                  fill="rgba(28, 232, 208, 0.22)"
                  stroke="rgba(28, 232, 208, 0.55)"
                  strokeWidth="0.4"
                />
              </svg>

              {/* Road Labels */}
              <span
                style={{
                  position: 'absolute',
                  right: '14%',
                  top: '12%',
                  fontSize: '0.64rem',
                  color: '#1CE8D0',
                  opacity: 0.85,
                  fontFamily: 'var(--font-mono)'
                }}
              >
                NH-48 BYPASS
              </span>
              <span
                style={{
                  position: 'absolute',
                  left: '14%',
                  bottom: '10%',
                  fontSize: '0.64rem',
                  color: 'rgba(255,255,255,0.65)',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                KHANAPUR RD
              </span>

              {/* Zone Pins */}
              {BELAGAVI_CROWD_ZONES.map((zone) => {
                const selected = zone.id === activeZone.id;
                const pinColor =
                  zone.crowdLevel === 'Peak Surge'
                    ? '#E845A6'
                    : zone.crowdLevel === 'High Crowd'
                      ? '#F59E0B'
                      : '#1CE8D0';

                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZoneId(zone.id)}
                    style={{
                      position: 'absolute',
                      left: `${zone.x}%`,
                      top: `${zone.y}%`,
                      transform: 'translate(-50%, -50%)',
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      zIndex: selected ? 10 : 5,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4
                    }}
                  >
                    <span
                      style={{
                        width: selected ? 26 : 18,
                        height: selected ? 26 : 18,
                        borderRadius: '9999px',
                        background: pinColor,
                        border: selected ? '3px solid #FFFFFF' : '2px solid #180C32',
                        boxShadow: selected
                          ? `0 0 0 6px ${pinColor}44, 0 6px 16px rgba(0,0,0,0.5)`
                          : '0 4px 12px rgba(0,0,0,0.4)',
                        transition: 'all 0.2s ease',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#170B32',
                        fontSize: '0.65rem',
                        fontWeight: 800
                      }}
                    >
                      {zone.activeEvents}
                    </span>
                    <span
                      style={{
                        padding: '2px 7px',
                        borderRadius: '9999px',
                        background: selected ? '#FFFFFF' : 'rgba(17, 7, 38, 0.85)',
                        color: selected ? '#170B32' : '#FFFFFF',
                        fontSize: '0.67rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        border: '1px solid rgba(255,255,255,0.16)'
                      }}
                    >
                      {zone.name.split(' & ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick Zone Selector Strip */}
            <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
              {BELAGAVI_CROWD_ZONES.map((z) => {
                const active = z.id === activeZone.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setSelectedZoneId(z.id)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '9999px',
                      border: active
                        ? '1px solid #1CE8D0'
                        : '1px solid rgba(255,255,255,0.18)',
                      background: active ? 'rgba(28,232,208,0.16)' : 'rgba(255,255,255,0.06)',
                      color: active ? '#1CE8D0' : '#FFFFFF',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {z.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Selected Zone Details */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: 22,
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              gap: 16
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-violet-600)' }}>
                  SELECTED CROWD ZONE
                </div>
                <h3 className="font-display" style={{ margin: '2px 0 4px', fontSize: '1.35rem' }}>
                  {activeZone.name}
                </h3>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {activeZone.landmark}
                </div>
              </div>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '5px 11px',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  background: badgeStyle.bg,
                  color: badgeStyle.color,
                  border: `1px solid ${badgeStyle.border}`,
                  whiteSpace: 'nowrap'
                }}
              >
                <Users size={13} />
                {activeZone.crowdLevel}
              </span>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              <div
                style={{
                  padding: 12,
                  borderRadius: 12,
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start'
                }}
              >
                <Car size={17} color="var(--brand-violet-600)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Parking &amp; Vehicle Advisory
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    {activeZone.parkingNote}
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: 12,
                  borderRadius: 12,
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start'
                }}
              >
                <Bus size={17} color="var(--accent-cyan-deep)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Public Transit &amp; Access
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    {activeZone.transitNote}
                  </div>
                </div>
              </div>
            </div>

            {/* Events in this Zone */}
            <div>
              <div
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: 8
                }}
              >
                Events at this Crowd Spot ({zoneEvents.length})
              </div>

              <div style={{ display: 'grid', gap: 9 }}>
                {zoneEvents.length === 0 ? (
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    No scheduled listings in this zone for the current filter.
                  </div>
                ) : (
                  zoneEvents.map((ev) => (
                    <div
                      key={ev.id}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 12,
                        border: '1px solid var(--border-subtle)',
                        background: 'var(--bg-page)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: '0.88rem',
                            color: 'var(--text-primary)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {ev.title}
                        </div>
                        <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                          {ev.dateLabel} · {ev.timings}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                        <a
                          href={getGoogleMapsUrl(ev)}
                          target="_blank"
                          rel="noreferrer"
                          title="Open in Google Maps"
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: '9999px',
                            border: '1px solid var(--border-strong)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-primary)'
                          }}
                        >
                          <ExternalLink size={14} />
                        </a>
                        <button
                          type="button"
                          onClick={() => onSelectEvent(ev)}
                          style={{
                            padding: '6px 11px',
                            borderRadius: '9999px',
                            border: 'none',
                            background: 'var(--brand-violet-800)',
                            color: '#FFFFFF',
                            fontSize: '0.76rem',
                            fontWeight: 700
                          }}
                        >
                          Inspect
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
