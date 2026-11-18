import React, { useMemo, useState } from 'react';
import { ArrowRight, Clock, MapPin, Search, X } from 'lucide-react';
import { CATEGORIES, ListingType, TRIPS } from '../data/trips';
import { useApp } from '../context/AppContext';

const BUDGET_BANDS = [
  { label: 'Any Budget', min: 0, max: 999999 },
  { label: '₹0 – ₹10,000', min: 0, max: 10000 },
  { label: '₹10,000 – ₹20,000', min: 10000, max: 20000 },
  { label: '₹20,000 – ₹30,000', min: 20000, max: 30000 },
  { label: '₹30,000 – ₹40,000', min: 30000, max: 40000 },
  { label: '₹40,000 – ₹50,000', min: 40000, max: 50000 },
  { label: '₹50,000 – ₹60,000', min: 50000, max: 60000 },
];

export const SearchOverlay: React.FC = () => {
  const { searchOpen, setSearchOpen, navigate } = useApp();
  const [tab, setTab] = useState<ListingType>('treks');
  const [category, setCategory] = useState<string>('all');
  const [budgetIdx, setBudgetIdx] = useState<number>(0);
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const band = BUDGET_BANDS[budgetIdx];
    const q = query.trim().toLowerCase();
    return TRIPS.filter((t) => {
      if (!t.listings.includes(tab)) return false;
      if (category !== 'all' && !t.categories.includes(category)) return false;
      if (t.price < band.min || t.price > band.max) return false;
      if (
        q &&
        !t.title.toLowerCase().includes(q) &&
        !t.location.toLowerCase().includes(q) &&
        !t.region.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tab, category, budgetIdx, query]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#1A2126]/75 backdrop-blur-sm flex items-start justify-center p-4 sm:p-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Search Trips"
    >
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] overflow-hidden mt-8">
        <div className="px-6 py-5 border-b border-[#E6E3DC] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1A2126]">
              FIND YOUR NEXT EXPEDITION
            </h2>
            <p className="text-xs sm:text-sm text-[#5A656E]">
              Filter across Treks, Activities, and Tours by category and budget band
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="w-10 h-10 rounded-lg border border-[#E6E3DC] flex items-center justify-center text-[#1A2126] hover:bg-[#FAF9F6]"
            aria-label="Close search overlay"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 bg-[#FAF9F6]">
          {/* Tabs: Treks / Activities / Tours */}
          <div className="inline-flex items-center p-1 bg-white border border-[#E6E3DC] rounded-lg">
            {(['treks', 'activities', 'tours'] as ListingType[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`px-5 py-2 text-sm font-semibold rounded-md capitalize transition-colors ${
                  tab === t ? 'bg-[#1A2126] text-white' : 'text-[#5A656E] hover:text-[#1A2126]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destination or trip..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E6E3DC] rounded-lg text-sm text-[#1A2126] focus:border-[#1A2126]"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-[#E6E3DC] rounded-lg text-sm text-[#1A2126]"
              aria-label="Select Category"
            >
              <option value="all">Select Category (All)</option>
              {Object.values(CATEGORIES).map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              value={budgetIdx}
              onChange={(e) => setBudgetIdx(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 bg-white border border-[#E6E3DC] rounded-lg text-sm text-[#1A2126]"
              aria-label="Select Budget"
            >
              {BUDGET_BANDS.map((band, idx) => (
                <option key={band.label} value={idx}>
                  {band.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="p-6 max-h-[52vh] overflow-y-auto">
          {results.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-base font-semibold text-[#1A2126]">No search results found.</p>
              <p className="text-sm text-[#5A656E]">
                Try broadening your budget band or selecting another category, or plan a custom trip.
              </p>
              <button
                type="button"
                onClick={() => navigate('/customize-thrill')}
                className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F5B700] text-[#1A2126] text-sm font-semibold hover:bg-[#E0A700]"
              >
                Customize Your Thrill <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.map((trip) => (
                <button
                  key={trip.slug}
                  type="button"
                  onClick={() => navigate(`/tour-detail/${trip.slug}`)}
                  className="flex items-center gap-4 p-3 rounded-xl border border-[#E6E3DC] hover:border-[#1A2126] bg-white text-left transition-all group"
                >
                  <img
                    src={trip.image}
                    alt={trip.title}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-lg object-cover shrink-0 bg-[#1A2126]"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-[#1A2126] truncate group-hover:text-[#D99E00] transition-colors">
                      {trip.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-3 text-xs text-[#5A656E]">
                      <span className="flex items-center gap-1 truncate">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        {trip.location}
                      </span>
                      <span className="flex items-center gap-1 shrink-0">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        {trip.duration}
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-sm font-semibold text-[#1A2126] tabular-nums">
                      ₹ {trip.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
