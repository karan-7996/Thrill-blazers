import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { ASSETS, CATEGORIES, ListingType, TRIPS } from '../data/trips';
import { TripCard } from '../components/TripCard';
import { useApp } from '../context/AppContext';

interface ListingPageProps {
  mode: ListingType | 'category';
  categorySlug?: string;
}

const ITEMS_PER_PAGE = 6;

export const ListingPage: React.FC<ListingPageProps> = ({ mode, categorySlug }) => {
  const { navigate } = useApp();
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'duration'>('featured');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [maxBudget, setMaxBudget] = useState<number>(60000);
  const [page, setPage] = useState<number>(1);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setPage(1);
    setRegionFilter('all');
    setMaxBudget(60000);
    setSortBy('featured');
  }, [mode, categorySlug]);

  const meta = useMemo(() => {
    if (mode === 'category' && categorySlug) {
      const cat = CATEGORIES[categorySlug];
      if (cat) {
        return {
          h1: `Thrill Blazers ${cat.name}`,
          subtitle: cat.subtitle,
          banner: cat.banner,
        };
      }
      return {
        h1: 'Explore Category',
        subtitle: 'Curated Himalayan treks, tours, and adventure circuits.',
        banner: ASSETS.heroHimalaya,
      };
    }
    if (mode === 'treks') {
      return {
        h1: 'Thrill Blazers Treks & Tours',
        subtitle: 'Guided Himalayan summit treks, valley crossovers, and snow trails led by certified mountaineers.',
        banner: ASSETS.heroHimalaya,
      };
    }
    if (mode === 'tours') {
      return {
        h1: 'Thrill Blazers Tours',
        subtitle: 'Overland biking circuits, royal Rajasthan camps, classic Kashmir, Kerala backwaters, and Thailand escapes.',
        banner: ASSETS.ladakhBiking,
      };
    }
    return {
      h1: 'Thrill Blazers Tours By Activities',
      subtitle: 'High-altitude biking, leopard safaris in Jawai, river rafting, paragliding, and Garhwal ridge trails.',
      banner: ASSETS.jaisalmerDesert,
    };
  }, [mode, categorySlug]);

  const baseTrips = useMemo(() => {
    if (mode === 'category' && categorySlug) {
      return TRIPS.filter((t) => t.categories.includes(categorySlug));
    }
    if (mode === 'treks' || mode === 'tours' || mode === 'activities') {
      return TRIPS.filter((t) => t.listings.includes(mode));
    }
    return TRIPS;
  }, [mode, categorySlug]);

  const regions = useMemo(() => {
    const set = new Set(baseTrips.map((t) => t.region));
    return Array.from(set).sort();
  }, [baseTrips]);

  const filteredTrips = useMemo(() => {
    let list = baseTrips.filter((t) => {
      if (regionFilter !== 'all' && t.region !== regionFilter) return false;
      if (t.price > maxBudget) return false;
      return true;
    });
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === 'duration') list = [...list].sort((a, b) => a.days - b.days);
    return list;
  }, [baseTrips, regionFilter, maxBudget, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredTrips.length / ITEMS_PER_PAGE));
  const pagedTrips = filteredTrips.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const hasActiveFilters = regionFilter !== 'all' || maxBudget < 60000;

  return (
    <div className="pt-[74px]">
      {/* Full-width Banner + H1 (Blueprint Layout Vocabulary) */}
      <section className="relative h-64 sm:h-72 bg-[#1d1a1c] flex items-end overflow-hidden">
        <img
          src={meta.banner}
          alt={meta.h1}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(84,64,74,0.48) 0%, rgba(29,26,28,0.72) 100%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <div className="flex items-center gap-2 text-xs text-white/75 mb-2">
            <button type="button" onClick={() => navigate('/')} className="hover:text-[#f7d9c6]">
              Home
            </button>
            <span>/</span>
            <span className="text-[#f7d9c6] font-medium">{meta.h1}</span>
          </div>
          <h1 className="font-serif-gilda text-4xl sm:text-5xl text-white tracking-tight">
            {meta.h1}
          </h1>
          <p className="text-sm sm:text-base text-white/85 mt-1.5 max-w-2xl">{meta.subtitle}</p>
        </div>
      </section>

      {/* Controls Bar: Sort, Filter by, Count */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1d1a1c]/10">
          <p className="text-sm text-[#5c5156]">
            Showing <span className="font-semibold text-[#1d1a1c] tabular-nums">{filteredTrips.length}</span>{' '}
            {filteredTrips.length === 1 ? 'expedition' : 'expeditions'}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-colors ${
                showFilters || hasActiveFilters
                  ? 'border-[#1d1a1c] bg-[#1d1a1c] text-white'
                  : 'border-[#1d1a1c]/30 bg-white/80 text-[#1d1a1c] hover:border-[#1d1a1c]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filter By
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort trips"
              className="px-4 py-2 rounded-full border border-[#1d1a1c]/30 bg-white/80 text-sm font-medium text-[#1d1a1c]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="duration">Duration: Shortest First</option>
            </select>
          </div>
        </div>

        {/* Expandable Filter Panel */}
        {showFilters && (
          <div className="mt-5 p-5 rounded-[16px] bg-white/90 border border-[#ead9cf] grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
            <div>
              <label className="block text-xs font-semibold text-[#5c5156] mb-1.5">Region</label>
              <select
                value={regionFilter}
                onChange={(e) => {
                  setRegionFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3.5 py-2 rounded-lg border border-[#ead9cf] text-sm text-[#1d1a1c] bg-white"
              >
                <option value="all">All Regions</option>
                {regions.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5c5156] mb-1.5">
                Max Budget:{' '}
                <span className="font-semibold text-[#1d1a1c] tabular-nums">
                  ₹ {maxBudget.toLocaleString('en-IN')}
                </span>
              </label>
              <input
                type="range"
                min={5000}
                max={60000}
                step={2500}
                value={maxBudget}
                onChange={(e) => {
                  setMaxBudget(Number(e.target.value));
                  setPage(1);
                }}
                className="w-full accent-[#1d1a1c]"
              />
            </div>

            <div className="flex justify-end">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setRegionFilter('all');
                    setMaxBudget(60000);
                    setPage(1);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f39419] hover:text-[#1d1a1c]"
                >
                  <X className="w-4 h-4" />
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        )}

        {/* Cards Grid */}
        {pagedTrips.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <p className="text-lg font-bold text-[#1d1a1c]">No expeditions match your current filter.</p>
            <p className="text-sm text-[#5c5156]">
              Try increasing your budget filter or ask our team to craft a custom itinerary.
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setRegionFilter('all');
                  setMaxBudget(60000);
                }}
                className="px-4 py-2 rounded-full border border-[#1d1a1c] text-sm font-semibold text-[#1d1a1c]"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => navigate('/customize-thrill')}
                className="px-4 py-2 rounded-full bg-[#f39419] text-sm font-semibold text-white"
              >
                Customize Thrill
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-[clamp(14px,2.2vw,30px)]">
            {pagedTrips.map((trip) => (
              <TripCard key={trip.slug} trip={trip} />
            ))}
          </div>
        )}

        {/* Pagination (Prev, 1, 2, Next) */}
        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 200, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-[#E6E3DC] bg-white text-sm font-medium text-[#1A2126] disabled:opacity-40 hover:border-[#1A2126]"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setPage(n);
                  window.scrollTo({ top: 200, behavior: 'smooth' });
                }}
                className={`w-10 h-10 rounded-lg text-sm font-mono font-semibold tabular-nums transition-colors ${
                  page === n
                    ? 'bg-[#1A2126] text-white'
                    : 'bg-white border border-[#E6E3DC] text-[#1A2126] hover:border-[#1A2126]'
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 200, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-[#E6E3DC] bg-white text-sm font-medium text-[#1A2126] disabled:opacity-40 hover:border-[#1A2126]"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
