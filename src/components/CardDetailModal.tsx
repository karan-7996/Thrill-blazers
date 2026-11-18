import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  ChevronDown,
  Compass,
  Heart,
  HeartPulse,
  Minus,
  PhoneCall,
  Plus,
  ShieldCheck,
  Star,
  Tent,
  Utensils,
} from 'lucide-react';
import { Trip, TRIPS } from '../data/trips';
import { useApp } from '../context/AppContext';
import { StayCard } from './StayCard';
import { HeroSearchState } from './HeroCinematic';

const AVATARS = [
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_2bc44540-0fec-4b94-9f47-722c00c851dd.png&w=120&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_fee8e948-a5dc-4e86-9ecc-dc8dbce6b660.png&w=120&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_ce259660-2765-42ee-a5b0-3afee70b11aa.png&w=120&q=85',
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function formatDetailDate(d: Date | null, fallback: string): string {
  if (!d) return fallback;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

interface CardDetailModalProps {
  trip: Trip;
  sourceRect: DOMRect | null;
  search: HeroSearchState;
  onClose: () => void;
  onSelectTrip: (trip: Trip, rect: DOMRect) => void;
}

export const CardDetailModal: React.FC<CardDetailModalProps> = ({
  trip,
  sourceRect,
  search,
  onClose,
  onSelectTrip,
}) => {
  const { wishlist, toggleWishlist, createBooking, showToast, navigate } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);
  const targetPhotoRef = useRef<HTMLDivElement>(null);
  const flyerRef = useRef<HTMLDivElement>(null);

  const [entered, setEntered] = useState(false);
  const [closing, setClosing] = useState(false);
  const [flightDone, setFlightDone] = useState(!sourceRect);
  const [activePhoto, setActivePhoto] = useState(trip.image);
  const [guests, setGuests] = useState(Math.max(1, search.adults + search.children));
  const [booked, setBooked] = useState(false);
  const [openDay, setOpenDay] = useState(1);

  const isLiked = wishlist.includes(trip.slug);

  useEffect(() => {
    setActivePhoto(trip.image);
    setBooked(false);
    setOpenDay(1);
    if (scrollRef.current) scrollRef.current.scrollTo({ top: 0 });
    const t = window.setTimeout(() => setEntered(true), 20);
    return () => window.clearTimeout(t);
  }, [trip]);

  // Lock body scroll while detail sheet is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Shared-element photo flight over 900ms with easeInOutCubic (Section 7)
  useLayoutEffect(() => {
    if (!sourceRect || !targetPhotoRef.current || !flyerRef.current) {
      setFlightDone(true);
      return;
    }

    setFlightDone(false);
    const dest = targetPhotoRef.current.getBoundingClientRect();
    const flyer = flyerRef.current;
    const start = performance.now();
    const duration = 900;
    let rafId = 0;

    const step = (now: number) => {
      const raw = Math.min(1, (now - start) / duration);
      const e = easeInOutCubic(raw);
      const x = sourceRect.left + (dest.left - sourceRect.left) * e;
      const y = sourceRect.top + (dest.top - sourceRect.top) * e;
      const w = sourceRect.width + (dest.width - sourceRect.width) * e;
      const h = sourceRect.height + (dest.height - sourceRect.height) * e;
      const r = 12 + (10 - 12) * e;

      flyer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      flyer.style.width = `${w}px`;
      flyer.style.height = `${h}px`;
      flyer.style.borderRadius = `${r}px`;

      if (raw < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setFlightDone(true);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [trip, sourceRect]);

  const handleClose = () => {
    setClosing(true);
    window.setTimeout(() => onClose(), 520);
  };

  const handleBookNow = () => {
    if (booked) return;
    const total = Math.round(trip.price * guests * 1.05);
    createBooking({
      tripSlug: trip.slug,
      tripTitle: trip.title,
      tripImage: trip.image,
      batchDate: formatDetailDate(search.checkIn, trip.batches[0] || 'Dec 22, 2026'),
      travelers: guests,
      paymentMode: 'token',
      totalAmount: total,
      amountPaid: 500 * guests,
      walletUsed: 0,
    });
    setBooked(true);
  };

  const galleryThumbs = [
    trip.gallery[0] || trip.image,
    trip.gallery[1] || TRIPS[(TRIPS.indexOf(trip) + 1) % TRIPS.length].image,
    trip.gallery[2] || TRIPS[(TRIPS.indexOf(trip) + 2) % TRIPS.length].image,
  ];

  const similarTrips = TRIPS.filter((t) => t.slug !== trip.slug).slice(0, 4);

  const revealStyle = (order: number): React.CSSProperties => ({
    opacity: entered && !closing ? 1 : 0,
    transform: entered && !closing ? 'translateY(0px)' : 'translateY(26px)',
    transition: `opacity 0.65s cubic-bezier(0.16,1,0.3,1) ${250 + order * 70}ms, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${250 + order * 70}ms`,
  });

  return (
    <>
      {/* Full-screen white detail sheet with top 290px peach band */}
      <div
        ref={scrollRef}
        className="fixed inset-0 z-[45] overflow-y-auto bg-white"
        style={{
          opacity: entered && !closing ? 1 : 0,
          transition: 'opacity 0.55s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {/* Top 290px Peach Band */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[290px] bg-[#f7d9c6] pointer-events-none"
        />

        <div
          className="relative z-10 pt-[96px] pb-20"
          style={{ paddingLeft: 'clamp(20px, 9.5vw, 170px)', paddingRight: 'clamp(20px, 9.5vw, 170px)' }}
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#1d1a1c] mb-7"
            style={revealStyle(0)}
          >
            <button
              type="button"
              onClick={handleClose}
              className="hover:underline font-medium"
            >
              Home
            </button>
            <span className="opacity-50">›</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('/treks-tours');
              }}
              className="hover:underline"
            >
              Treks & Tours
            </button>
            <span className="opacity-50">›</span>
            <span>{trip.region}</span>
            <span className="opacity-50">›</span>
            <span className="text-[#8a7f83]">
              {trip.title}, {trip.location}
            </span>
          </nav>

          {/* Two Columns: 1.18fr and 1fr (stacks <= 1000px) */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_1fr] gap-10 lg:gap-12 items-start">
            {/* LEFT COLUMN */}
            <div className="space-y-4">
              {/* Main Photo Target (aspect 512:445, radius 10px) */}
              <div
                ref={targetPhotoRef}
                className="relative aspect-[512/445] rounded-[10px] overflow-hidden bg-[#f7d9c6]"
                style={{ opacity: flightDone ? 1 : 0 }}
              >
                <img
                  src={activePhoto}
                  alt={trip.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => toggleWishlist(trip.slug)}
                  aria-label="Save trip"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 flex items-center justify-center shadow-md"
                >
                  <Heart
                    className="w-4 h-4"
                    style={{
                      color: isLiked ? '#ff4d5e' : '#1d1a1c',
                      fill: isLiked ? '#ff4d5e' : 'none',
                    }}
                  />
                </button>
              </div>

              {/* Three square interior / route thumbnails (16px gap, third has +9 overlay) */}
              <div className="grid grid-cols-3 gap-4" style={revealStyle(2)}>
                {galleryThumbs.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setActivePhoto(img)}
                    className="relative aspect-square rounded-[10px] overflow-hidden transition-transform duration-300 hover:-translate-y-1.5 shadow-sm"
                  >
                    <img
                      src={img}
                      alt={`${trip.title} gallery ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    {i === 2 && (
                      <div className="absolute inset-0 bg-[#1d1a1c]/55 flex items-center justify-center text-white text-xl font-semibold">
                        +9
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {/* Day-by-Day Itinerary Accordion */}
              <div className="pt-6 space-y-3" style={revealStyle(4)}>
                <h3 className="font-serif-gilda text-2xl text-[#1d1a1c]">Expedition Itinerary</h3>
                <div className="divide-y divide-[#efe2da] border border-[#efe2da] rounded-[14px] overflow-hidden">
                  {trip.itinerary.slice(0, 6).map((day) => {
                    const isOpen = openDay === day.day;
                    return (
                      <div key={day.day} className="bg-white">
                        <button
                          type="button"
                          onClick={() => setOpenDay(isOpen ? 0 : day.day)}
                          className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-[#fdf0e7]/60"
                        >
                          <span className="text-sm font-semibold text-[#1d1a1c]">
                            <span className="text-[#f39419] mr-2 tabular-nums">
                              Day {String(day.day).padStart(2, '0')}
                            </span>
                            {day.title}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#8a7f83] transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="px-4 pb-4 text-[13.5px] text-[#5c5156] leading-relaxed">
                            {day.description}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">
              {/* Property / Trip Title in Gilda Display (~38px) */}
              <div className="space-y-3" style={revealStyle(1)}>
                <h1 className="font-serif-gilda text-[32px] sm:text-[38px] leading-[1.12] text-[#1d1a1c]">
                  {trip.title}
                </h1>
                <div className="flex items-center gap-2 text-[13.5px] text-[#5c5156]">
                  <span>Hosted by</span>
                  <img
                    src={AVATARS[0]}
                    alt="Mr. Dhaivat Pandya"
                    referrerPolicy="no-referrer"
                    className="w-5 h-5 rounded-full object-cover"
                  />
                  <span className="font-semibold text-[#1d1a1c]">
                    Mr. Dhaivat Pandya · Thrill Blazers
                  </span>
                </div>
              </div>

              {/* About */}
              <div className="space-y-2" style={revealStyle(2)}>
                <h2 className="font-serif-gilda text-[22px] text-[#1d1a1c]">
                  About {trip.title}
                </h2>
                <p className="text-[14.5px] text-[#5c5156] leading-relaxed">{trip.summary}</p>
              </div>

              {/* White Booking Card (radius 18px, soft shadow) */}
              <div
                className="bg-white rounded-[18px] p-6 space-y-5 border border-[#f2e4dc]"
                style={{
                  boxShadow: '0 16px 46px rgba(110, 65, 55, 0.12)',
                  ...revealStyle(3),
                }}
              >
                <div className="flex items-baseline justify-between">
                  <div className="text-[#1d1a1c] tabular-nums">
                    <span className="text-[26px] font-bold">
                      ₹{trip.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm text-[#8a7f83] ml-1">/{trip.duration}</span>
                  </div>
                  <span className="text-xs text-[#5c5156]">₹500 token available</span>
                </div>

                {/* Pale grey Check In & Check Out box */}
                <div className="grid grid-cols-2 divide-x divide-[#e4dce0] rounded-[12px] bg-[#f6f3f4] p-3.5">
                  <div className="pr-3">
                    <span className="block text-[11px] uppercase tracking-wider text-[#8a7f83]">
                      Check In
                    </span>
                    <span className="text-sm font-semibold text-[#1d1a1c]">
                      {formatDetailDate(search.checkIn, 'Dec 22, 2026')}
                    </span>
                  </div>
                  <div className="pl-3">
                    <span className="block text-[11px] uppercase tracking-wider text-[#8a7f83]">
                      Check Out
                    </span>
                    <span className="text-sm font-semibold text-[#1d1a1c]">
                      {formatDetailDate(search.checkOut, 'Dec 27, 2026')}
                    </span>
                  </div>
                </div>

                {/* Guests Row */}
                <div className="flex items-center justify-between py-1">
                  <div>
                    <p className="text-sm font-semibold text-[#1d1a1c]">Guests</p>
                    <p className="text-xs text-[#8a7f83]">
                      Total est. ₹{(trip.price * guests).toLocaleString('en-IN')} + 5% GST
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="w-8 h-8 rounded-full border border-[#dfd4ce] flex items-center justify-center hover:border-[#1d1a1c]"
                      aria-label="Decrease guests"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-semibold w-5 text-center tabular-nums">
                      {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(12, g + 1))}
                      className="w-8 h-8 rounded-full border border-[#dfd4ce] flex items-center justify-center hover:border-[#1d1a1c]"
                      aria-label="Increase guests"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Orange #f39419 Book Now Pill -> Green "Booked ✓" */}
                <button
                  type="button"
                  onClick={handleBookNow}
                  className="w-full py-3.5 rounded-full text-white text-[15px] font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                  style={{
                    backgroundColor: booked ? '#1e9e5a' : '#f39419',
                  }}
                >
                  {booked ? (
                    <>
                      Booked <Check className="w-4 h-4" />
                    </>
                  ) : (
                    'Book Now'
                  )}
                </button>
              </div>

              {/* Rating Row between hairlines */}
              <div
                className="py-5 border-y border-[#efe2da] flex flex-wrap items-center justify-between gap-4"
                style={revealStyle(4)}
              >
                <div className="space-y-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-bold text-[#1d1a1c] tabular-nums">4.8</span>
                    <span className="text-xs text-[#8a7f83]">(128 reviews)</span>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5"
                        style={{ color: '#ff4d5e', fill: '#ff4d5e' }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center -space-x-2.5">
                  {AVATARS.map((av, i) => (
                    <img
                      key={av}
                      src={av}
                      alt={`Reviewer ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-[38px] h-[38px] rounded-full object-cover border-2 border-white"
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => showToast('Thank you! Traveler review form unlocked in your account.')}
                  className="px-4 py-1.5 rounded-full border border-[#1d1a1c] text-xs font-semibold text-[#1d1a1c] hover:bg-[#1d1a1c] hover:text-white transition-colors"
                >
                  Rate Now
                </button>
              </div>

              {/* Amenities: 3 x 2 grid of thin-line icons */}
              <div className="space-y-3" style={revealStyle(5)}>
                <h3 className="font-serif-gilda text-xl text-[#1d1a1c]">Amenities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 text-[13.5px] text-[#5c5156]">
                  {[
                    { icon: Compass, label: 'Certified Guide' },
                    { icon: HeartPulse, label: 'Medical Backup' },
                    { icon: Tent, label: 'Quality Shelter' },
                    { icon: Award, label: 'ISO 9001:2015' },
                    { icon: Utensils, label: 'Nutritious Meals' },
                    { icon: PhoneCall, label: '24×7 Helpline' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-[#1d1a1c] stroke-[1.5] shrink-0" />
                        <span>{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-1 text-xs text-[#8a7f83] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#f39419] shrink-0" />
                <span>
                  ATOAI Registered · Decathlon Adventure Partner ·{' '}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(`/tour-detail/${trip.slug}`);
                    }}
                    className="underline text-[#1d1a1c]"
                  >
                    Open Full Page View
                  </button>
                </span>
              </div>
            </div>
          </div>

          {/* Similar Places / Expeditions (4 cards using same StayCard component) */}
          <div className="mt-20 pt-12 border-t border-[#efe2da]">
            <h2 className="font-serif-gilda text-[28px] sm:text-[34px] text-[#1d1a1c] mb-8">
              Similar Places to Explore
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-[clamp(14px,2.2vw,30px)]">
              {similarTrips.map((sim, idx) => (
                <StayCard
                  key={sim.slug}
                  trip={sim}
                  index={idx}
                  visible={true}
                  onCardClick={(nextTrip, rect) => onSelectTrip(nextTrip, rect)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Shared-Element Flight Clone */}
      {!flightDone && sourceRect && (
        <div
          ref={flyerRef}
          aria-hidden="true"
          className="fixed top-0 left-0 z-[60] overflow-hidden pointer-events-none shadow-2xl"
          style={{
            transform: `translate3d(${sourceRect.left}px, ${sourceRect.top}px, 0)`,
            width: `${sourceRect.width}px`,
            height: `${sourceRect.height}px`,
            borderRadius: '12px',
            willChange: 'transform, width, height, border-radius',
          }}
        >
          <img
            src={trip.image}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </>
  );
};
