import React from 'react';
import { ArrowUpDown, CalendarCheck2, History, Layers, MapPin, Search, Sparkles, X } from 'lucide-react';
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
  sortBy = 'craze',
  onSortChange,
  statusCounts = { all: 0, active: 0, upcoming: 0, completed: 0 },
  resultCount,
  onResetFilters,
  t
}) {
  const hasFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedNeighborhood !== 'All Areas' ||
    selectedStatus !== 'active' ||
    sortBy !== 'craze';

  const statusTabs = [
    {
      id: 'all',
      label: t.statusTabs?.all || 'All',
      count: statusCounts.all,
      icon: Layers
    },
    {
      id: 'active',
      label: t.statusTabs?.active || 'Upcoming & Live',
      count: statusCounts.active,
      icon: Sparkles
    },
    {
      id: 'Upcoming',
      label: t.statusTabs?.upcoming || 'Upcoming',
      count: statusCounts.upcoming,
      icon: CalendarCheck2
    },
    {
      id: 'Completed',
      label: t.statusTabs?.completed || 'Completed',
      count: statusCounts.completed,
      icon: History
    }
  ];

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '18px',
        boxShadow: 'var(--shadow-sm)',
        marginBottom: 24,
        display: 'grid',
        gap: 14
      }}
    >
      {/* Status Tabs with Live Counts */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          flexWrap: 'wrap'
        }}
      >
        <div
          role="tablist"
          aria-label="Filter events by status"
          className="no-scrollbar"
          style={{
            display: 'flex',
            gap: 8,
            overflowX: 'auto',
            maxWidth: '100%',
            paddingBottom: 2
          }}
        >
          {statusTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedStatus === tab.id;
            const isCompletedTab = tab.id === 'Completed';
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onStatusChange(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-pill)',
                  border: isActive
                    ? isCompletedTab
                      ? '1px solid var(--border-strong)'
                      : '1px solid #1CE8D0'
                    : '1px solid var(--border-subtle)',
                  background: isActive
                    ? isCompletedTab
                      ? 'var(--brand-violet-800)'
                      : 'var(--brand-violet-800)'
                    : 'var(--bg-subtle)',
                  color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.16s ease'
                }}
              >
                <Icon
                  size={14}
                  color={
                    isActive
                      ? isCompletedTab
                        ? '#CBD5E1'
                        : '#1CE8D0'
                      : isCompletedTab
                        ? 'var(--text-muted)'
                        : 'var(--brand-violet-600)'
                  }
                />
                <span>{tab.label}</span>
                <span
                  style={{
                    padding: '1px 7px',
                    borderRadius: '9999px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    background: isActive ? 'rgba(255,255,255,0.16)' : 'var(--bg-card)',
                    color: isActive ? '#1CE8D0' : 'var(--text-muted)'
                  }}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '8px 14px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.8rem',
              fontWeight: 600,
              whiteSpace: 'nowrap'
            }}
          >
            <X size={14} />
            {t.clearFilters}
          </button>
        )}
      </div>

      {/* Search, Neighborhood & Sort Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 12
        }}
      >
        <div style={{ position: 'relative' }}>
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
            placeholder={t.searchPlaceholder}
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
                {area === 'All Areas' ? t.allAreas : area}
              </option>
            ))}
          </select>
        </div>

        <div style={{ position: 'relative' }}>
          <ArrowUpDown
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
            value={sortBy}
            onChange={(e) => onSortChange?.(e.target.value)}
            aria-label="Sort Belagavi events"
            style={{
              width: '100%',
              padding: '11px 14px 11px 38px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-page)',
              color: 'var(--text-primary)',
              fontSize: '0.9rem',
              fontWeight: 600,
              fontFamily: 'inherit'
            }}
          >
            <option value="craze">{t.sortOptions?.craze || 'Highest Craze First'}</option>
            <option value="upcoming">{t.sortOptions?.upcoming || 'Upcoming First'}</option>
            <option value="calendar">{t.sortOptions?.calendar || 'Calendar Order'}</option>
          </select>
        </div>
      </div>

      {/* Category Pills & Result Count */}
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
                {t.categories[cat.id] || cat.label}
              </button>
            );
          })}
        </div>

        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          {t.showing} <strong style={{ color: 'var(--text-primary)' }}>{resultCount}</strong>{' '}
          {resultCount === 1 ? t.listingSingular : t.listingPlural}
        </span>
      </div>
    </div>
  );
}
