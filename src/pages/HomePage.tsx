import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Award, Compass, Users } from 'lucide-react';
import { BRAND_STATS } from '../data/brandData';
import { Trip, TRIPS } from '../data/trips';
import { useApp } from '../context/AppContext';
import { HeroCinematic, HeroSearchState } from '../components/HeroCinematic';
import { StayCard } from '../components/StayCard';
import { CardDetailModal } from '../components/CardDetailModal';

interface HomePageProps {
  onDetailStateChange?: (open: boolean) => void;
  closeSignal?: number;
}

export const HomePage: React.FC<HomePageProps> = ({
  onDetailStateChange,
  closeSignal = 0,
}) => {
  const { navigate } = useApp();
  const staysRef = useRef<HTMLElement>(null);
  const [cardsVisible, setCardsVisible] = useState(false);

  const [search, setSearch] = useState<HeroSearchState>({
    destination: 'All Destinations',
    checkIn: null,
    checkOut: null,
    adults: 2,
    children: 0,
  });

  const [selectedDetail, setSelectedDetail] = useState<{
    trip: Trip;
    rect: DOMRect | null;
  } | null>(null);

  // Allow Navbar logo click to close detail modal
  useEffect(() => {
    if (closeSignal > 0 && selectedDetail) {
      setSelectedDetail(null);
    }
  }, [closeSignal]);

  useEffect(() => {
    onDetailStateChange?.(Boolean(selectedDetail));
  }, [selectedDetail, onDetailStateChange]);

  // Entrance reveal when stays section scrolls into view (Section 6)
  useEffect(() => {
    const el = staysRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setCardsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Show 8 featured / summer-special trips filtered by hero destination
  const featuredTrips = useMemo(() => {
    const pool =
      search.destination === 'All Destinations'
        ? TRIPS
        : TRIPS.filter(
            (t) =>
              t.region.toLowerCase() === search.destination.toLowerCase() ||
              t.location.toLowerCase().includes(search.destination.toLowerCase())
          );
    const list = pool.length > 0 ? pool : TRIPS;
    return list.slice(0, 8);
  }, [search.destination]);

  const scrollToStays = () => {
    staysRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full overflow-x-clip">
      {/* 4 & 5. Full-Bleed Cinematic 3-Slide Hero + Clouds + Right Rail + Search Bar */}
      <HeroCinematic
        search={search}
        onSearchChange={setSearch}
        onSubmitSearch={scrollToStays}
      />

      {/* 6. Pulled-Up "Recomended Places to Stay" / Expeditions Section (-17vh desktop, -8vh <=640px) */}
      <section
        ref={staysRef}
        className="relative z-[12] -mt-[8vh] sm:-mt-[17vh] pb-20"
        style={{
          paddingLeft: 'clamp(20px, 9.5vw, 170px)',
          paddingRight: 'clamp(20px, 9.5vw, 170px)',
        }}
      >
        <div className="flex items-center justify-between gap-4 mb-8">
          <div>
            <h2
              className="font-serif-gilda text-[#1d1a1c] leading-tight"
              style={{ fontSize: 'clamp(26px, 2.45vw, 36px)' }}
            >
              Recomended Places to Explore
            </h2>
            {search.destination !== 'All Destinations' && (
              <p className="text-xs text-[#5c5156] mt-1">
                Filtered by <strong>{search.destination}</strong> ·{' '}
                <button
                  type="button"
                  onClick={() => setSearch({ ...search, destination: 'All Destinations' })}
                  className="underline text-[#1d1a1c]"
                >
                  Show all
                </button>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate('/treks-tours')}
            className="px-5 py-2 rounded-[20px] text-[13.5px] font-medium text-[#1d1a1c] hover:bg-[#1d1a1c] hover:text-white transition-colors whitespace-nowrap shrink-0"
            style={{ border: '1.4px solid #1d1a1c' }}
          >
            See All
          </button>
        </div>

        {/* Two rows of 4 cards (2 columns <= 1000px) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[clamp(14px,2.2vw,30px)]">
          {featuredTrips.map((trip, idx) => (
            <StayCard
              key={trip.slug}
              trip={trip}
              index={idx}
              visible={cardsVisible}
              onCardClick={(clickedTrip, rect) =>
                setSelectedDetail({ trip: clickedTrip, rect })
              }
            />
          ))}
        </div>
      </section>

      {/* Thrill Blazers Verified Stats & Community Showcase (Warm Sunset Peach Continuation) */}
      <section
        className="pb-20 space-y-16"
        style={{
          paddingLeft: 'clamp(20px, 9.5vw, 170px)',
          paddingRight: 'clamp(20px, 9.5vw, 170px)',
        }}
      >
        {/* 4 Verified Brand Proof Stats */}
        <div className="py-10 border-y border-[#1d1a1c]/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {BRAND_STATS.map((s) => (
            <div key={s.label}>
              <p className="font-serif-gilda text-4xl sm:text-5xl text-[#1d1a1c] tabular-nums">
                {s.value}
              </p>
              <p className="text-xs sm:text-sm text-[#5c5156] mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Curated Thrill Blazers Invitations (TBH Club, Customize Thrill, Why Thrillblazers) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div
            className="rounded-[18px] bg-white/80 backdrop-blur-sm p-7 flex flex-col justify-between gap-6"
            style={{ boxShadow: '0 12px 32px rgba(110,60,50,0.08)' }}
          >
            <div className="space-y-2.5">
              <Award className="w-5 h-5 text-[#f39419]" />
              <h3 className="font-serif-gilda text-2xl text-[#1d1a1c]">Why Thrillblazers?</h3>
              <p className="text-sm text-[#5c5156] leading-relaxed">
                Gujarat Tourism 2019 Best Adventure Tour Operator, ISO 9001:2015 certified, ATOAI
                registered, Decathlon partner, and &ldquo;First I, and Then Others&rdquo; route testing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/why-thrillblazers')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d1a1c] hover:text-[#f39419] transition-colors"
            >
              Read all 14 guarantees <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div
            className="rounded-[18px] bg-[#1d1a1c] text-white p-7 flex flex-col justify-between gap-6"
            style={{ boxShadow: '0 14px 36px rgba(29,26,28,0.18)' }}
          >
            <div className="space-y-2.5">
              <Users className="w-5 h-5 text-[#f39419]" />
              <h3 className="font-serif-gilda text-2xl text-white">TBH Biking & Hiking Club</h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Monthly group rides, mountain cleanups, Rubaru business networking, ₹300 Thrill
                Wallet welcome bonus, and two ₹1,000 trip vouchers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/tbh-club')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f39419] hover:text-white transition-colors"
            >
              Explore TBH Club <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div
            className="rounded-[18px] bg-white/80 backdrop-blur-sm p-7 flex flex-col justify-between gap-6"
            style={{ boxShadow: '0 12px 32px rgba(110,60,50,0.08)' }}
          >
            <div className="space-y-2.5">
              <Compass className="w-5 h-5 text-[#f39419]" />
              <h3 className="font-serif-gilda text-2xl text-[#1d1a1c]">Customize Thrill</h3>
              <p className="text-sm text-[#5c5156] leading-relaxed">
                You Dream it, We Make it — private treks, corporate offsites, and honeymoons from
                Swiss Tents to 5-Star Hotels across India & Thailand.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/customize-thrill')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d1a1c] hover:text-[#f39419] transition-colors"
            >
              Plan your custom trip <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. Shared-Element Flight Detail Modal */}
      {selectedDetail && (
        <CardDetailModal
          trip={selectedDetail.trip}
          sourceRect={selectedDetail.rect}
          search={search}
          onClose={() => setSelectedDetail(null)}
          onSelectTrip={(nextTrip, rect) => setSelectedDetail({ trip: nextTrip, rect })}
        />
      )}
    </div>
  );
};
