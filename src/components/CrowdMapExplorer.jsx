import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  AlertTriangle,
  Bus,
  Car,
  Clock,
  ExternalLink,
  Navigation,
  Users
} from 'lucide-react';
import { BELAGAVI_CROWD_ZONES } from '../data/belagaviEvents';
import { getCrowdBadgeStyle, getGoogleMapsUrl } from '../utils/calendar';

export function CrowdMapExplorer({ events, onSelectEvent, isNightTheme, t }) {
  const [selectedZoneId, setSelectedZoneId] = useState(BELAGAVI_CROWD_ZONES[2].id); // Kirloskar Road default
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersRef = useRef({});

  const activeZone =
    BELAGAVI_CROWD_ZONES.find((z) => z.id === selectedZoneId) || BELAGAVI_CROWD_ZONES[0];

  const zoneEvents = events.filter((ev) => {
    if (ev.zoneId === activeZone.id) return true;
    // Also match Shahapur / Kapileshwar / Kirloskar / Ramdev Galli corridor events
    if (
      activeZone.id === 'zone-shahapur' ||
      activeZone.id === 'zone-kapileshwar' ||
      activeZone.id === 'zone-ramdev-galli'
    ) {
      return ev.neighborhood === 'Shahapur & Kapileshwar';
    }
    return false;
  });

  const badgeStyle = getCrowdBadgeStyle(activeZone.crowdLevel);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return undefined;

    const map = L.map(mapContainerRef.current, {
      center: [15.8497, 74.505],
      zoom: 13,
      zoomControl: true,
      scrollWheelZoom: false
    });
    mapRef.current = map;

    BELAGAVI_CROWD_ZONES.forEach((zone) => {
      const style = getCrowdBadgeStyle(zone.crowdLevel);
      const isSelected = zone.id === selectedZoneId;

      const marker = L.circleMarker([zone.lat, zone.lng], {
        radius: isSelected ? 12 : 9,
        color: '#FFFFFF',
        weight: isSelected ? 3 : 2,
        fillColor: style.hex,
        fillOpacity: 0.94
      }).addTo(map);

      marker.bindTooltip(zone.name, {
        direction: 'top',
        offset: [0, -8]
      });

      marker.bindPopup(
        `<div style="min-width:190px;font-family:inherit;">
          <div style="font-size:11px;font-weight:700;color:${style.hex};text-transform:uppercase;">${zone.crowdLevel}</div>
          <div style="font-weight:700;font-size:14px;margin:2px 0 4px;">${zone.name}</div>
          <div style="font-size:12px;opacity:0.85;margin-bottom:4px;"><strong>Peak:</strong> ${zone.peakHours}</div>
          <div style="font-size:11px;opacity:0.8;">${zone.diversionAlert}</div>
        </div>`,
        { className: 'utsav-leaflet-popup' }
      );

      marker.on('click', () => {
        setSelectedZoneId(zone.id);
      });

      markersRef.current[zone.id] = marker;
    });

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
      tileLayerRef.current = null;
    };
  }, []);

  // Switch map tiles cleanly when light/dark theme changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const tileUrl = isNightTheme
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

    tileLayerRef.current = L.tileLayer(tileUrl, {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      maxZoom: 19
    }).addTo(map);
  }, [isNightTheme]);

  // Highlight selected marker & pan smoothly
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    BELAGAVI_CROWD_ZONES.forEach((zone) => {
      const marker = markersRef.current[zone.id];
      if (!marker) return;
      const isSelected = zone.id === activeZone.id;
      marker.setStyle({
        radius: isSelected ? 13 : 9,
        weight: isSelected ? 3.5 : 2
      });
      if (isSelected) {
        marker.bringToFront();
      }
    });

    map.panTo([activeZone.lat, activeZone.lng], { animate: true, duration: 0.45 });
  }, [activeZone]);

  return (
    <section
      id="crowd-map"
      style={{
        paddingBlock: '52px',
        background: 'var(--bg-band-alt)',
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
              {t.mapEyebrow}
            </span>
            <h2 className="font-display" style={{ margin: 0, fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>
              {t.mapTitle}
            </h2>
          </div>

          <p style={{ margin: 0, maxWidth: 480, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {t.mapDesc}
          </p>
        </div>

        <div className="crowd-split">
          {/* Interactive Leaflet Map Container */}
          <div
            style={{
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              padding: 16,
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12
            }}
          >
            {/* Legend */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10
              }}
            >
              <span className="font-display" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                Belagavi Live Crowd Map (15.85° N, 74.50° E)
              </span>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#E845A6' }} />
                  {t.crowdLevels['Peak Surge']}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#F59E0B' }} />
                  {t.crowdLevels['High Crowd']}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#7C3AED' }} />
                  {t.crowdLevels.Moderate}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#1CE8D0' }} />
                  {t.crowdLevels['Low Crowd']}
                </span>
              </div>
            </div>

            {/* Leaflet Viewport */}
            <div
              ref={mapContainerRef}
              aria-label="Interactive Belagavi Crowd Map"
              style={{
                width: '100%',
                height: 360,
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)'
              }}
            />

            {/* Quick Zone Selector Strip */}
            <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 2 }}>
              {BELAGAVI_CROWD_ZONES.map((z) => {
                const active = z.id === activeZone.id;
                const zStyle = getCrowdBadgeStyle(z.crowdLevel);
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => {
                      setSelectedZoneId(z.id);
                      const m = markersRef.current[z.id];
                      if (m) m.openPopup();
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '6px 12px',
                      borderRadius: '9999px',
                      border: active
                        ? `1px solid ${zStyle.hex}`
                        : '1px solid var(--border-strong)',
                      background: active ? 'var(--brand-violet-800)' : 'var(--bg-subtle)',
                      color: active ? '#FFFFFF' : 'var(--text-primary)',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: zStyle.hex
                      }}
                    />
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
              gap: 14
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
              <div>
                <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--brand-violet-600)' }}>
                  SELECTED CROWD ZONE
                </div>
                <h3 className="font-display" style={{ margin: '2px 0 4px', fontSize: '1.3rem' }}>
                  {activeZone.name}
                </h3>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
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
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  background: badgeStyle.bg,
                  color: badgeStyle.color,
                  border: `1px solid ${badgeStyle.border}`,
                  whiteSpace: 'nowrap'
                }}
              >
                <Users size={13} />
                {t.crowdLevels[activeZone.crowdLevel] || activeZone.crowdLevel}
              </span>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              <div
                style={{
                  padding: 11,
                  borderRadius: 12,
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start'
                }}
              >
                <Clock size={16} color="var(--brand-violet-600)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {t.peakHoursLabel}
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {activeZone.peakHours}
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: 11,
                  borderRadius: 12,
                  background: 'var(--accent-magenta-soft)',
                  border: '1px solid rgba(232, 69, 166, 0.28)',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start'
                }}
              >
                <AlertTriangle size={16} color="#c81e7c" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#c81e7c' }}>
                    {t.diversionLabel}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-primary)' }}>
                    {activeZone.diversionAlert}
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: 11,
                  borderRadius: 12,
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start'
                }}
              >
                <Car size={16} color="var(--brand-violet-600)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {t.parkingAdvisory}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {activeZone.parkingNote}
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: 11,
                  borderRadius: 12,
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start'
                }}
              >
                <Bus size={16} color="var(--accent-cyan-deep)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Public Transit &amp; Access
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {activeZone.transitNote}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: 8
                }}
              >
                {t.eventsAtSpot} ({zoneEvents.length})
              </div>

              <div style={{ display: 'grid', gap: 8 }}>
                {zoneEvents.length === 0 ? (
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    General procession corridor / gathering checkpoint.
                  </div>
                ) : (
                  zoneEvents.slice(0, 3).map((ev) => (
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
                            fontSize: '0.86rem',
                            color: 'var(--text-primary)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {ev.title}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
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
                            width: 30,
                            height: 30,
                            borderRadius: '9999px',
                            border: '1px solid var(--border-strong)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-primary)'
                          }}
                        >
                          <ExternalLink size={13} />
                        </a>
                        <button
                          type="button"
                          onClick={() => onSelectEvent(ev)}
                          style={{
                            padding: '5px 10px',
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
