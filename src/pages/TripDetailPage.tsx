import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Heart,
  MapPin,
  Minus,
  Mountain,
  Plus,
  ShieldCheck,
  Wallet,
  X,
} from 'lucide-react';
import { TRIPS } from '../data/trips';
import { useApp } from '../context/AppContext';
import { TripCard } from '../components/TripCard';

interface TripDetailPageProps {
  slug: string;
}

export const TripDetailPage: React.FC<TripDetailPageProps> = ({ slug }) => {
  const { navigate, wishlist, toggleWishlist, walletBalance, createBooking } = useApp();
  const trip = TRIPS.find((t) => t.slug === slug) ?? TRIPS[0];

  const [activePhoto, setActivePhoto] = useState(trip.image);
  const [selectedBatch, setSelectedBatch] = useState(trip.batches[0]);
  const [travelers, setTravelers] = useState(1);
  const [paymentMode, setPaymentMode] = useState<'token' | 'full'>('token');
  const [useWallet, setUseWallet] = useState(false);
  const [openDay, setOpenDay] = useState<number>(1);
  const [bookedId, setBookedId] = useState<string | null>(null);

  useEffect(() => {
    setActivePhoto(trip.image);
    setSelectedBatch(trip.batches[0]);
    setTravelers(1);
    setPaymentMode('token');
    setUseWallet(false);
    setOpenDay(1);
    setBookedId(null);
  }, [trip]);

  const isSaved = wishlist.includes(trip.slug);
  const baseTotal = trip.price * travelers;
  const gstAmount = Math.round(baseTotal * 0.05);
  const grandTotal = baseTotal + gstAmount;
  const rawPayNow = paymentMode === 'token' ? 500 * travelers : grandTotal;
  const maxWalletDeduction = useWallet && paymentMode === 'full' ? Math.min(walletBalance, grandTotal - 500) : 0;
  const finalPayNow = Math.max(500 * travelers, rawPayNow - maxWalletDeduction);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const record = createBooking({
      tripSlug: trip.slug,
      tripTitle: trip.title,
      tripImage: trip.image,
      batchDate: selectedBatch,
      travelers,
      paymentMode,
      totalAmount: grandTotal,
      amountPaid: finalPayNow,
      walletUsed: maxWalletDeduction,
    });
    setBookedId(record.id);
  };

  const similar = TRIPS.filter((t) => t.slug !== trip.slug).slice(0, 3);

  return (
    <div className="pt-[72px]">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E6E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center gap-2 text-xs text-[#5A656E]">
          <button type="button" onClick={() => navigate('/')} className="hover:text-[#1A2126]">
            Home
          </button>
          <span>/</span>
          <button type="button" onClick={() => navigate('/treks-tours')} className="hover:text-[#1A2126]">
            Treks & Tours
          </button>
          <span>/</span>
          <span className="text-[#1A2126] font-semibold truncate">{trip.title}</span>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Content Column (8 cols) */}
          <div className="lg:col-span-8 space-y-10">
            {/* Title & Metadata */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#5A656E]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#1A2126]">
                  <MapPin className="w-4 h-4 text-[#D99E00]" />
                  {trip.location}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                  <Clock className="w-4 h-4 text-[#D99E00]" />
                  {trip.duration}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Mountain className="w-4 h-4 text-[#D99E00]" />
                  {trip.difficulty}
                  {trip.altitude ? ` (${trip.altitude})` : ''}
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#1A2126] leading-[1.03]">
                {trip.title}
              </h1>
            </div>

            {/* Primary Gallery */}
            <div className="space-y-3">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#1A2126]">
                <img
                  src={activePhoto}
                  alt={trip.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => toggleWishlist(trip.slug)}
                  aria-label="Toggle wishlist"
                  className="absolute top-4 right-4 px-3.5 py-2 rounded-lg bg-white/90 backdrop-blur-sm text-xs font-semibold text-[#1A2126] flex items-center gap-1.5 hover:bg-white"
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
                  {isSaved ? 'Saved' : 'Save Trip'}
                </button>
              </div>
              {trip.gallery.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {trip.gallery.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setActivePhoto(img)}
                      className={`aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all ${
                        activePhoto === img ? 'border-[#F5B700]' : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`${trip.title} view ${i + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Overview & Highlights */}
            <div className="space-y-5">
              <h2 className="font-display text-3xl font-bold text-[#1A2126]">EXPEDITION OVERVIEW</h2>
              <p className="text-base text-[#4A555E] leading-relaxed">{trip.summary}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {trip.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5 p-4 rounded-xl bg-white border border-[#E6E3DC]">
                    <Check className="w-4 h-4 text-[#D99E00] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#1A2126] leading-snug">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Day-by-Day Itinerary Accordion */}
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-bold text-[#1A2126]">DAY-BY-DAY ITINERARY</h2>
              <div className="divide-y divide-[#E6E3DC] rounded-xl border border-[#E6E3DC] bg-white overflow-hidden">
                {trip.itinerary.map((item) => {
                  const isOpen = openDay === item.day;
                  return (
                    <div key={item.day}>
                      <button
                        type="button"
                        onClick={() => setOpenDay(isOpen ? 0 : item.day)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9F6] transition-colors"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span className="font-mono text-xs font-bold text-[#B88600] uppercase shrink-0 tabular-nums">
                            Day {String(item.day).padStart(2, '0')}
                          </span>
                          <span className="text-sm sm:text-base font-semibold text-[#1A2126] truncate">
                            {item.title}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#5A656E] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-sm text-[#4A555E] leading-relaxed pl-[4.5rem]">
                          {item.description}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-white border border-[#E6E3DC] space-y-4">
                <h3 className="font-display text-2xl font-bold text-[#1A2126]">INCLUSIONS</h3>
                <ul className="space-y-2.5 text-sm text-[#3F4A52]">
                  {trip.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-xl bg-white border border-[#E6E3DC] space-y-4">
                <h3 className="font-display text-2xl font-bold text-[#1A2126]">EXCLUSIONS</h3>
                <ul className="space-y-2.5 text-sm text-[#3F4A52]">
                  {trip.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Sticky Booking Sidebar (4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-[#E6E3DC] shadow-sm p-6 space-y-6">
              <div className="pb-5 border-b border-[#E6E3DC] flex items-baseline justify-between">
                <div>
                  <span className="block text-xs text-[#5A656E]">Package Price (per person)</span>
                  <span className="font-mono text-3xl font-bold text-[#1A2126] tabular-nums">
                    ₹ {trip.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <span className="text-xs font-mono text-[#5A656E]">{trip.duration}</span>
              </div>

              {bookedId ? (
                <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
                  <p className="text-sm font-bold text-emerald-900">Booking Confirmed · {bookedId}</p>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    Your seat for <strong>{selectedBatch}</strong> ({travelers}{' '}
                    {travelers === 1 ? 'traveler' : 'travelers'}) is reserved. Amount recorded:{' '}
                    <strong className="font-mono">₹ {finalPayNow.toLocaleString('en-IN')}</strong>.
                  </p>
                  <div className="pt-2 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => navigate('/account')}
                      className="w-full py-2.5 rounded-lg bg-[#1A2126] text-white text-xs font-semibold hover:bg-[#2C3740]"
                    >
                      View in Booking History
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookedId(null)}
                      className="w-full py-2 rounded-lg border border-emerald-300 text-emerald-900 text-xs font-semibold"
                    >
                      Book Another Batch
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBook} className="space-y-5">
                  {/* Batch Date */}
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1.5">
                      Select Departure Batch
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-[#5A656E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        value={selectedBatch}
                        onChange={(e) => setSelectedBatch(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#E6E3DC] text-sm font-medium text-[#1A2126]"
                      >
                        {trip.batches.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Travelers Stepper */}
                  <div className="flex items-center justify-between py-2 px-3.5 rounded-lg border border-[#E6E3DC]">
                    <span className="text-sm font-medium text-[#1A2126]">Travelers</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                        className="w-8 h-8 rounded-md border border-[#E6E3DC] flex items-center justify-center hover:bg-[#FAF9F6]"
                        aria-label="Decrease travelers"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono font-semibold text-sm w-5 text-center tabular-nums">
                        {travelers}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTravelers((n) => Math.min(12, n + 1))}
                        className="w-8 h-8 rounded-md border border-[#E6E3DC] flex items-center justify-center hover:bg-[#FAF9F6]"
                        aria-label="Increase travelers"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Payment Option (₹500 Booking Token vs Full Payment per Blueprint Policy) */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-[#5A656E]">Payment Option</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentMode('token');
                          setUseWallet(false);
                        }}
                        className={`p-3 rounded-lg border text-left transition-colors ${
                          paymentMode === 'token'
                            ? 'border-[#1A2126] bg-[#FAF9F6]'
                            : 'border-[#E6E3DC] hover:border-[#9CA3AF]'
                        }`}
                      >
                        <span className="block text-xs font-bold text-[#1A2126]">Booking Token</span>
                        <span className="font-mono text-xs text-[#5A656E] tabular-nums">
                          ₹ {(500 * travelers).toLocaleString('en-IN')} now
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMode('full')}
                        className={`p-3 rounded-lg border text-left transition-colors ${
                          paymentMode === 'full'
                            ? 'border-[#1A2126] bg-[#FAF9F6]'
                            : 'border-[#E6E3DC] hover:border-[#9CA3AF]'
                        }`}
                      >
                        <span className="block text-xs font-bold text-[#1A2126]">Full Payment</span>
                        <span className="font-mono text-xs text-[#5A656E] tabular-nums">
                          ₹ {grandTotal.toLocaleString('en-IN')}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Thrill Wallet Toggle (only on Full Payment, non-transferable policy) */}
                  {walletBalance > 0 && paymentMode === 'full' && (
                    <label className="flex items-center justify-between gap-2 p-3 rounded-lg bg-[#FAF9F6] border border-[#E6E3DC] cursor-pointer">
                      <span className="flex items-center gap-2 text-xs font-medium text-[#1A2126]">
                        <Wallet className="w-4 h-4 text-[#D99E00]" />
                        Use Thrill Wallet (₹{walletBalance.toLocaleString('en-IN')})
                      </span>
                      <input
                        type="checkbox"
                        checked={useWallet}
                        onChange={(e) => setUseWallet(e.target.checked)}
                        className="accent-[#1A2126] w-4 h-4"
                      />
                    </label>
                  )}

                  {/* Breakdown */}
                  <div className="space-y-2 pt-2 border-t border-[#E6E3DC] text-xs text-[#5A656E]">
                    <div className="flex justify-between">
                      <span>
                        Base ({travelers} × ₹{trip.price.toLocaleString('en-IN')})
                      </span>
                      <span className="font-mono tabular-nums text-[#1A2126]">
                        ₹ {baseTotal.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST (5%, non-refundable)</span>
                      <span className="font-mono tabular-nums text-[#1A2126]">
                        ₹ {gstAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                    {maxWalletDeduction > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>Thrill Wallet Credit</span>
                        <span className="font-mono tabular-nums">
                          - ₹ {maxWalletDeduction.toLocaleString('en-IN')}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between pt-2 border-t border-[#E6E3DC] text-sm font-bold text-[#1A2126]">
                      <span>Pay Now</span>
                      <span className="font-mono tabular-nums">
                        ₹ {finalPayNow.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-lg bg-[#F5B700] text-[#1A2126] text-sm font-bold hover:bg-[#E0A700] transition-colors"
                  >
                    Confirm Seat Now
                  </button>
                </form>
              )}

              <div className="pt-4 border-t border-[#E6E3DC] space-y-2 text-[11px] text-[#5A656E]">
                <p className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#D99E00] shrink-0" />
                  <span>
                    Rs. 500 booking token is non-refundable. Full package payment is due before
                    departure.{' '}
                    <button
                      type="button"
                      onClick={() => navigate('/refund-cancellation-policy')}
                      className="underline text-[#1A2126] font-medium"
                    >
                      Cancellation Policy
                    </button>
                  </span>
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Similar Trips */}
        <div className="mt-20 pt-14 border-t border-[#E6E3DC]">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1A2126] mb-8">
            SIMILAR EXPEDITIONS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {similar.map((s) => (
              <TripCard key={s.slug} trip={s} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
