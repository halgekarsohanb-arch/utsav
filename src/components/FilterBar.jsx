import React from 'react';
import { Filter, MapPin, Search, X } from 'lucide-react';
import { CATEGORIES, NEIGHBORHOODS } from '../data/belagaviEvents';

export function FilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedNeighborhood,
  onNeighborhoodChange,
  selectedStatus,
  onStatusChange,
  resultCount,
  onResetFilters
}) {
  const hasFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedNeighborhood !== 'All Areas' ||
    selectedStatus !== 'all';

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '18px',
        boxShadow: 'var(--shadow-sm)',
        marginBottom: 24
      }}
    >
      {/* Top Row: Search + Neighborhood + Status */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 12,
          marginBottom: 14
        }}
      >
        <div style={{ position: 'relative', gridColumn: 'span 1' }}>
          <Search
            size={17}
            style={{
              position: 'absolute',
              left: 14,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)'
            }}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Ganeshotsav, GIT, Tilakwadi, Kunda..."
            aria-label="Search Belagavi events, venues, or neighborhoods"
            style={{
              width: '100%',
              padding: '11px 14px 11px 40px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-page)',
              color: 'var(--text-primary)',
              fontSize: '0.9rem',
              fontFamily: 'inherit'
            }}
          />
        </div>

        <div style={{ position: 'relative' }}>
          <MapPin
            size={16}
            style={{
              position: 'absolute',
              left: 14,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--accent-magenta)',
              pointerEvents: 'none'
            }}
          />
          <select
            value={selectedNeighborhood}
            onChange={(e) => onNeighborhoodChange(e.target.value)}
            aria-label="Filter by Belagavi neighborhood"
            style={{
              width: '100%',
              padding: '11px 14px 11px 38px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-page)',
              color: 'var(--text-primary)',
              fontSize: '0.9rem',
              fontFamily: 'inherit'
            }}
          >
            {NEIGHBORHOODS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Filter
              size={15}
              style={{
                position: 'absolute',
                left: 14,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--brand-violet-600)',
                pointerEvents: 'none'
              }}
            />
            <select
              value={selectedStatus}
              onChange={(e) => onStatusChange(e.target.value)}
              aria-label="Filter by timing status"
              style={{
                width: '100%',
                padding: '11px 14px 11px 38px',
                borderRadius: 'var(--radius-pill)',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-page)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                fontFamily: 'inherit'
              }}
            >
              <option value="all">Any Timing</option>
              <option value="Live Now">Live Now</option>
              <option value="This Weekend">This Weekend</option>
              <option value="Upcoming">Upcoming</option>
            </select>
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '10px 14px',
                borderRadius: 'var(--radius-pill)',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.82rem',
                fontWeight: 600,
                whiteSpace: 'nowrap'
              }}
            >
              <X size={14} />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Category Pill Rail */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap'
        }}
      >
        <div
          className="no-scrollbar"
          style={{
            display: 'flex',
            gap: 8,
            overflowX: 'auto',
            paddingBottom: 2,
            maxWidth: '100%'
          }}
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                style={{
                  padding: '7px 14px',
                  borderRadius: 'var(--radius-pill)',
                  border: active
                    ? '1px solid var(--brand-violet-800)'
                    : '1px solid var(--border-subtle)',
                  background: active ? 'var(--brand-violet-800)' : 'var(--bg-subtle)',
                  color: active ? '#FFFFFF' : 'var(--text-secondary)',
                  fontWeight: active ? 700 : 600,
                  fontSize: '0.83rem',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.16s ease'
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          Showing <strong style={{ color: 'var(--text-primary)' }}>{resultCount}</strong>{' '}
          {resultCount === 1 ? 'listing' : 'listings'}
        </span>
      </div>
    </div>
  );
}
