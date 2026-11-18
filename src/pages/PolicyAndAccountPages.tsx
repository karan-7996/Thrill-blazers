import React, { useState } from 'react';
import {
  Calendar,
  ChevronDown,
  Heart,
  LogOut,
  ShieldCheck,
  User,
  Wallet,
} from 'lucide-react';
import {
  BRAND_CONTACT,
  CANCELLATION_FAQS,
  CANCELLATION_NOTES,
  GENERAL_TERMS_CLAUSES,
} from '../data/brandData';
import { ASSETS, TRIPS } from '../data/trips';
import { useApp } from '../context/AppContext';
import { TripCard } from '../components/TripCard';

/* ---------------- FAQS (/faqs) ---------------- */
export const FaqsPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="pt-[72px]">
      <section className="relative h-56 sm:h-64 bg-[#161C20] flex items-end overflow-hidden">
        <img
          src={ASSETS.heroHimalaya}
          alt="Refund & Cancellation FAQs"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12171A]/90 via-[#12171A]/60 to-[#12171A]/25" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white">
            Refund & Cancellation Policy – FAQs
          </h1>
          <p className="text-sm text-[#DCE2E7] mt-1">
            Transparent booking, cancellation, Thrill Wallet, and rescheduling guidelines.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        {/* Tier Schedule Summary Table */}
        <div className="bg-white rounded-2xl border border-[#E6E3DC] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E6E3DC] bg-[#FAF9F6]">
            <h2 className="font-display text-2xl font-bold text-[#1A2126]">
              CANCELLATION REFUND SCHEDULE
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E6E3DC]">
            {[
              { window: 'Before 30 Days', refund: '90% Refund' },
              { window: '21 – 29 Days', refund: '75% Refund' },
              { window: '15 – 19 Days', refund: '50% Refund' },
              { window: 'Within 14 Days', refund: 'No Refund' },
            ].map((tier) => (
              <div key={tier.window} className="p-5">
                <p className="text-xs text-[#5A656E]">{tier.window}</p>
                <p className="font-mono text-lg font-bold text-[#1A2126] mt-1 tabular-nums">
                  {tier.refund}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-[#E6E3DC] rounded-2xl border border-[#E6E3DC] bg-white overflow-hidden">
          {CANCELLATION_FAQS.map((item, idx) => (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9F6]"
              >
                <span className="text-sm sm:text-base font-bold text-[#1A2126]">{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#5A656E] shrink-0 transition-transform ${
                    openIdx === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIdx === idx && (
                <div className="px-6 pb-5 text-sm text-[#4A555E] leading-relaxed">{item.a}</div>
              )}
            </div>
          ))}
        </div>

        {/* Important Notes */}
        <div className="p-6 rounded-2xl bg-[#161C20] text-white space-y-3">
          <h3 className="font-display text-2xl font-bold text-[#F5B700]">IMPORTANT NOTES</h3>
          <ul className="space-y-2 text-sm text-[#D7DDE2] list-disc pl-5">
            {CANCELLATION_NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <p className="pt-3 border-t border-white/10 text-xs text-[#B2BDC6]">
            Cancellation Assistance: {BRAND_CONTACT.cancellationPhone} ({BRAND_CONTACT.workingHours}
            ) · {BRAND_CONTACT.bookingsEmail}
          </p>
        </div>
      </section>
    </div>
  );
};

/* ---------------- LEGAL PAGES ---------------- */
export const LegalPage: React.FC<{
  type: 'refund' | 'general-terms' | 'terms-of-service' | 'privacy';
}> = ({ type }) => {
  const titles = {
    refund: 'Refund & Cancellation Policy',
    'general-terms': 'General Terms & Conditions',
    'terms-of-service': 'Terms Of Service',
    privacy: 'Privacy and Cookies',
  };

  return (
    <div className="pt-[72px]">
      <section className="bg-[#161C20] text-white py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F5B700]">
            Thrill Blazers Legal & Governance
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold mt-1">
            {titles[type]}
          </h1>
          <p className="text-xs text-[#B2BDC6] mt-2">
            Registered Office: {BRAND_CONTACT.address}
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-2xl border border-[#E6E3DC] p-6 sm:p-10 space-y-6 text-sm text-[#3F4A52] leading-relaxed">
          {type === 'refund' && (
            <>
              <ol className="space-y-5 list-decimal pl-5">
                {CANCELLATION_FAQS.map((item) => (
                  <li key={item.q}>
                    <strong className="text-[#1A2126]">{item.q}</strong> — {item.a}
                  </li>
                ))}
              </ol>
              <div className="pt-4 border-t border-[#E6E3DC] space-y-2">
                <h2 className="font-display text-2xl font-bold text-[#1A2126]">NOTES</h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  {CANCELLATION_NOTES.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {type === 'general-terms' && (
            <>
              <p className="text-xs uppercase tracking-wider font-semibold text-[#B88600]">
                All 28 Expedition Participation Clauses
              </p>
              <ol className="space-y-4 list-decimal pl-5">
                {GENERAL_TERMS_CLAUSES.map((clause, i) => (
                  <li key={i}>{clause}</li>
                ))}
              </ol>
            </>
          )}

          {type === 'terms-of-service' && (
            <>
              <h2 className="font-display text-2xl font-bold text-[#1A2126]">
                Welcome to Thrill Blazers
              </h2>
              <p>
                These terms and conditions outline the rules and regulations for the use of Thrill
                Blazers&apos; website (https://thrillblazers.in). Thrill Blazers is located at{' '}
                {BRAND_CONTACT.address}. By accessing this website we assume you accept these terms
                and conditions in full.
              </p>
              <h3 className="text-base font-bold text-[#1A2126]">Cookies & License</h3>
              <p>
                Unless otherwise stated, Thrill Blazers owns the intellectual property rights for
                all material on this platform. You must not republish, sell, rent, sub-license,
                reproduce, duplicate, or redistribute material from Thrill Blazers without prior
                written consent.
              </p>
              <h3 className="text-base font-bold text-[#1A2126]">User Comments & Hyperlinking</h3>
              <p>
                Certain areas of this platform offer users the opportunity to share trip reviews,
                photos, and contest entries. You grant Thrill Blazers a non-exclusive royalty-free
                license to display submitted content. Approved organizations requesting to link to
                our content may write to <strong>{BRAND_CONTACT.infoEmail}</strong> and allow 2–3
                weeks for a response.
              </p>
              <h3 className="text-base font-bold text-[#1A2126]">
                Iframes, Reservation of Rights & Content Liability
              </h3>
              <p>
                Without prior approval and express written permission, you may not create frames
                around our web pages. We reserve the right to request removal of any links to our
                website and to amend these terms at any time.
              </p>
            </>
          )}

          {type === 'privacy' && (
            <>
              <h2 className="font-display text-2xl font-bold text-[#1A2126]">
                Your Privacy Is Important to Us
              </h2>
              <p>
                This Privacy and Cookies policy applies to Thrill Blazers websites, booking portals,
                and partner platforms. We collect personal details strictly to process reservations,
                deliver customer service, administer accounts and Thrill Wallet credits, verify
                safety documentation, prevent fraud, and improve expedition quality.
              </p>
              <h3 className="text-base font-bold text-[#1A2126]">
                How We Use Cookies & Analytics
              </h3>
              <p>
                We use technical, functional, analytics, and commercial cookies to keep your session
                signed in, remember wishlist preferences, and measure site performance. You can
                manage or clear browser cookies at any time through your browser settings.
              </p>
              <h3 className="text-base font-bold text-[#1A2126]">Security & Under-18 Policy</h3>
              <p>
                We enforce strict security procedures to protect personal data and payment records
                (card details are never permanently retained beyond temporary processing windows).
                Our services are not directed at individuals under 18 without guardian consent.
              </p>
              <h3 className="text-base font-bold text-[#1A2126]">Data Requests & Privacy Contact</h3>
              <p>
                To request a copy of your personal information or request removal of your personal
                data, please contact <strong>{BRAND_CONTACT.email}</strong> or{' '}
                <strong>{BRAND_CONTACT.infoEmail}</strong>.
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

/* ---------------- AUTH PAGES (/login, /register) ---------------- */
export const AuthPage: React.FC<{ mode: 'login' | 'register' }> = ({ mode }) => {
  const { login, navigate } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, mode === 'register' ? name : undefined, phone);
    navigate('/account');
  };

  return (
    <div className="pt-[72px] min-h-[82vh] flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#E6E3DC] p-8 shadow-sm space-y-6">
        <div className="space-y-1">
          <img src={ASSETS.logo} alt="Thrill Blazers" className="h-9 w-auto mb-4" />
          <h1 className="font-display text-4xl font-extrabold text-[#1A2126]">
            {mode === 'login' ? 'WELCOME BACK' : 'CREATE YOUR ACCOUNT'}
          </h1>
          <p className="text-sm text-[#5A656E]">
            {mode === 'login'
              ? 'Sign in to view Booking History, Thrill Wallet, and saved treks.'
              : 'Sign up today and unlock ₹300 Thrill Wallet welcome credit.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#5A656E] mb-1">Full Name *</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5A656E] mb-1">Mobile No *</label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                />
              </div>
            </>
          )}
          <div>
            <label className="block text-xs font-semibold text-[#5A656E] mb-1">Email Address *</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="explorer@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5A656E] mb-1">Password *</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-[#F5B700] text-[#1A2126] text-sm font-bold hover:bg-[#E0A700]"
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-xs text-[#5A656E]">
          {mode === 'login' ? (
            <>
              New to Thrill Blazers?{' '}
              <button
                type="button"
                onClick={() => navigate('/register')}
                className="font-bold text-[#1A2126] underline"
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="font-bold text-[#1A2126] underline"
              >
                Login
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

/* ---------------- ACCOUNT, BOOKING HISTORY & THRILL WALLET (/account) ---------------- */
export const AccountPage: React.FC = () => {
  const {
    user,
    logout,
    walletBalance,
    walletLedger,
    bookings,
    wishlist,
    cancelBooking,
    rescheduleBooking,
    navigate,
  } = useApp();
  const [tab, setTab] = useState<'bookings' | 'wallet' | 'wishlist'>('bookings');

  if (!user) {
    return <AuthPage mode="login" />;
  }

  const savedTrips = TRIPS.filter((t) => wishlist.includes(t.slug));

  return (
    <div className="pt-[72px]">
      <section className="bg-[#161C20] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#F5B700] text-[#1A2126] font-display text-2xl font-extrabold flex items-center justify-center">
              {user.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="text-xs text-[#F5B700] font-semibold uppercase tracking-wider">
                {user.isTbhMember ? 'TBH Club Member' : 'Thrill Blazers Explorer'}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold">{user.name}</h1>
              <p className="text-xs text-[#B2BDC6]">
                {user.email} · {user.phone}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-5 py-3 rounded-xl bg-white/10 border border-white/15">
              <span className="block text-[11px] text-[#C7D0D7]">Thrill Wallet Balance</span>
              <span className="font-mono text-xl font-bold text-[#F5B700] tabular-nums">
                ₹ {walletBalance.toLocaleString('en-IN')}
              </span>
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-white/20 text-xs font-semibold hover:bg-white/10"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="inline-flex items-center p-1 bg-white border border-[#E6E3DC] rounded-lg">
          {[
            { id: 'bookings', label: `Booking History (${bookings.length})`, icon: Calendar },
            { id: 'wallet', label: `Thrill Wallet (₹${walletBalance})`, icon: Wallet },
            { id: 'wishlist', label: `Saved Trips (${savedTrips.length})`, icon: Heart },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as typeof tab)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                  tab === item.id ? 'bg-[#1A2126] text-white' : 'text-[#5A656E] hover:text-[#1A2126]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Bookings Tab */}
        {tab === 'bookings' && (
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <div className="p-12 rounded-2xl bg-white border border-[#E6E3DC] text-center space-y-3">
                <User className="w-8 h-8 text-[#D99E00] mx-auto" />
                <p className="text-base font-bold text-[#1A2126]">No bookings yet</p>
                <p className="text-sm text-[#5A656E]">
                  Reserve any Himalayan trek, biking circuit, or tour with a ₹500 booking token.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/treks-tours')}
                  className="mt-2 px-5 py-2.5 rounded-lg bg-[#F5B700] text-[#1A2126] text-sm font-bold"
                >
                  Browse Expeditions
                </button>
              </div>
            ) : (
              bookings.map((b) => (
                <div
                  key={b.id}
                  className="p-5 rounded-xl bg-white border border-[#E6E3DC] flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={b.tripImage}
                      alt={b.tripTitle}
                      className="w-24 h-20 rounded-lg object-cover shrink-0 bg-[#161C20]"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-mono text-[#5A656E]">
                        {b.id} · Booked {b.bookedOn} ·{' '}
                        <span
                          className={`font-bold ${
                            b.status === 'Cancelled'
                              ? 'text-rose-600'
                              : b.status === 'Rescheduled'
                                ? 'text-amber-700'
                                : 'text-emerald-700'
                          }`}
                        >
                          {b.status}
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate(`/tour-detail/${b.tripSlug}`)}
                        className="text-base font-bold text-[#1A2126] hover:text-[#B88600] text-left"
                      >
                        {b.tripTitle}
                      </button>
                      <p className="text-xs text-[#5A656E]">
                        Batch: <strong>{b.batchDate}</strong> · {b.travelers}{' '}
                        {b.travelers === 1 ? 'traveler' : 'travelers'} · Paid:{' '}
                        <span className="font-mono font-semibold text-[#1A2126]">
                          ₹{b.amountPaid.toLocaleString('en-IN')}
                        </span>{' '}
                        of ₹{b.totalAmount.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  {b.status === 'Confirmed' && (
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => rescheduleBooking(b.id, 'Next Available Batch')}
                        className="px-3.5 py-2 rounded-lg border border-[#E6E3DC] text-xs font-semibold text-[#1A2126] hover:border-[#1A2126]"
                      >
                        Reschedule (25%)
                      </button>
                      <button
                        type="button"
                        onClick={() => cancelBooking(b.id, 35)}
                        className="px-3.5 py-2 rounded-lg border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                      >
                        Cancel Seat (Policy Refund)
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Thrill Wallet Tab */}
        {tab === 'wallet' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6E3DC] p-6 space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#1A2126]">WALLET LEDGER</h2>
              {walletLedger.length === 0 ? (
                <p className="text-sm text-[#5A656E]">No wallet transactions recorded yet.</p>
              ) : (
                <div className="divide-y divide-[#E6E3DC]">
                  {walletLedger.map((tx) => (
                    <div key={tx.id} className="py-3.5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#1A2126]">{tx.description}</p>
                        <p className="text-xs text-[#5A656E]">{tx.date}</p>
                      </div>
                      <span
                        className={`font-mono text-sm font-bold tabular-nums ${
                          tx.type === 'credit' ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {tx.type === 'credit' ? '+' : '-'} ₹{tx.amount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E6E3DC] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#B88600] text-xs font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Thrill Wallet Policy</span>
              </div>
              <ul className="space-y-2 text-xs text-[#4A555E] list-disc pl-4 leading-relaxed">
                <li>Thrill Wallet balance is non-transferable.</li>
                <li>Wallet credits cannot be used for standalone train or flight ticket bookings.</li>
                <li>Eligible cancellation refunds are credited within 72 working hours.</li>
                <li>Join TBH Club to earn ₹300 joining bonus + ₹250 after every completed trip.</li>
              </ul>
            </div>
          </div>
        )}

        {/* Saved Wishlist Tab */}
        {tab === 'wishlist' && (
          <div>
            {savedTrips.length === 0 ? (
              <div className="p-12 rounded-2xl bg-white border border-[#E6E3DC] text-center space-y-3">
                <p className="text-base font-bold text-[#1A2126]">No saved expeditions yet</p>
                <button
                  type="button"
                  onClick={() => navigate('/treks-tours')}
                  className="px-5 py-2.5 rounded-lg bg-[#F5B700] text-[#1A2126] text-sm font-bold"
                >
                  Explore Treks & Tours
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedTrips.map((trip) => (
                  <TripCard key={trip.slug} trip={trip} />
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
