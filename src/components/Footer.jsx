import React from 'react';
import { MapPin, Sparkles } from 'lucide-react';
import { BrandMark } from './BrandMark';

export function Footer({ onNavigate, onOpenSubmit }) {
  return (
    <footer
      style={{
        background: 'var(--footer-bg)',
        color: '#FFFFFF',
        paddingBlock: '44px 36px',
        borderTop: '1px solid rgba(255,255,255,0.12)'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 28,
            marginBottom: 32
          }}
        >
          <div>
            <BrandMark />
            <p style={{ marginTop: 14, fontSize: '0.86rem', color: 'rgba(255,255,255,0.75)', maxWidth: 320 }}>
              Belagavi’s centralized community platform for public festivals, traditional
              processions, college fests, jatras, and cultural programs across every neighborhood.
            </p>
          </div>

          <div>
            <h4 className="font-display" style={{ margin: '0 0 12px', fontSize: '0.96rem', color: '#1CE8D0' }}>
              Explore Belagavi
            </h4>
            <div style={{ display: 'grid', gap: 8, fontSize: '0.86rem' }}>
              <button type="button" onClick={() => onNavigate('explore')} style={footerLinkStyle}>
                Featured Events &amp; Festivals
              </button>
              <button type="button" onClick={() => onNavigate('schedule')} style={footerLinkStyle}>
                Event Timings &amp; Schedule
              </button>
              <button type="button" onClick={() => onNavigate('map')} style={footerLinkStyle}>
                Crowd Locations &amp; Parking Radar
              </button>
              <button type="button" onClick={() => onNavigate('media')} style={footerLinkStyle}>
                Photos &amp; Highlight Reels
              </button>
              <button type="button" onClick={() => onNavigate('inquiries')} style={footerLinkStyle}>
                Community Inquiries &amp; Updates
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-display" style={{ margin: '0 0 12px', fontSize: '0.96rem', color: '#E845A6' }}>
              Popular Gathering Spots
            </h4>
            <div style={{ display: 'grid', gap: 7, fontSize: '0.84rem', color: 'rgba(255,255,255,0.78)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={13} color="#1CE8D0" /> Kirloskar Road &amp; Kapileshwar
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={13} color="#1CE8D0" /> Vaccine Depot Ground, Tilakwadi
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={13} color="#1CE8D0" /> Kumar Gandharva Rangmandir
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={13} color="#1CE8D0" /> Suvarna Vidhana Soudha Promenade
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-display" style={{ margin: '0 0 12px', fontSize: '0.96rem' }}>
              Organizing a Local Event?
            </h4>
            <p style={{ margin: '0 0 12px', fontSize: '0.84rem', color: 'rgba(255,255,255,0.75)' }}>
              Publish your mandal procession, campus fest, or cultural sabha for Belagavi residents.
            </p>
            <button
              type="button"
              onClick={onOpenSubmit}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '9px 16px',
                borderRadius: '9999px',
                border: 'none',
                background: '#1CE8D0',
                color: '#170B32',
                fontWeight: 700,
                fontSize: '0.84rem'
              }}
            >
              <Sparkles size={15} />
              Submit Local Event
            </button>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.12)',
            paddingTop: 18,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 10,
            fontSize: '0.78rem',
            color: 'rgba(255,255,255,0.62)'
          }}
        >
          <span>© 2026 utsav · Belagavi Community Event &amp; Festival Aggregator</span>
          <span>Built for Belagavi residents, students &amp; cultural visitors</span>
        </div>
      </div>
    </footer>
  );
}

const footerLinkStyle = {
  background: 'transparent',
  border: 'none',
  padding: 0,
  textAlign: 'left',
  color: 'rgba(255,255,255,0.78)',
  fontSize: '0.86rem'
};
