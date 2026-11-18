import React, { createContext, useContext, useEffect, useState } from 'react';
import { CATEGORIES, ContestEntry, INITIAL_CONTEST_ENTRIES, TRIPS } from '../data/trips';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  isTbhMember: boolean;
  joinedDate: string;
}

export interface WalletTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
}

export interface BookingRecord {
  id: string;
  tripSlug: string;
  tripTitle: string;
  tripImage: string;
  batchDate: string;
  travelers: number;
  paymentMode: 'token' | 'full';
  totalAmount: number;
  amountPaid: number;
  walletUsed: number;
  status: 'Confirmed' | 'Rescheduled' | 'Cancelled';
  bookedOn: string;
}

interface AppContextType {
  path: string;
  navigate: (to: string) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  user: UserProfile | null;
  login: (email: string, name?: string, phone?: string) => void;
  logout: () => void;
  walletBalance: number;
  walletLedger: WalletTransaction[];
  joinTbhClub: () => void;
  wishlist: string[];
  toggleWishlist: (slug: string) => void;
  bookings: BookingRecord[];
  createBooking: (booking: Omit<BookingRecord, 'id' | 'bookedOn' | 'status'>) => BookingRecord;
  cancelBooking: (id: string, daysBeforeTrip: number) => { refundAmount: number; message: string };
  rescheduleBooking: (id: string, newBatchDate: string) => { fee: number; message: string };
  contestEntries: ContestEntry[];
  votedIds: string[];
  voteContestEntry: (id: string) => void;
  addContestEntry: (entry: Omit<ContestEntry, 'id' | 'votes' | 'date'>) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEY = 'thrill_blazers_state_v1';

interface PersistedState {
  user: UserProfile | null;
  walletBalance: number;
  walletLedger: WalletTransaction[];
  wishlist: string[];
  bookings: BookingRecord[];
  contestEntries: ContestEntry[];
  votedIds: string[];
}

function getInitialRoute(): string {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash && hash.startsWith('/')) return hash;
  return '/';
}

function resolvePageTitle(path: string): string {
  const clean = path.split('?')[0];
  if (clean === '/') return 'Home | Thrill Blazers';
  if (clean === '/treks-tours') return 'Treks & Tours | Thrill Blazers';
  if (clean === '/tours') return 'Tours | Thrill Blazers';
  if (clean === '/activities') return 'Tours By Activities | Thrill Blazers';
  if (clean === '/customize-thrill') return 'Customize Thrill | Thrill Blazers';
  if (clean === '/why-thrillblazers') return 'Why Thrillblazers ? | Thrill Blazers';
  if (clean === '/tbh-club') return 'TBH Club | Thrill Blazers';
  if (clean === '/about-us') return 'About Us | Thrill Blazers';
  if (clean === '/thrill-diaries') return 'Thrill Diaries | Thrill Blazers';
  if (clean === '/contact') return 'Contact | Thrill Blazers';
  if (clean === '/travel-agent') return 'Travel Agent ? | Thrill Blazers';
  if (clean === '/faqs') return 'FAQs | Thrill Blazers';
  if (clean === '/contest-gallery') return 'Contest Gallery | Thrill Blazers';
  if (clean === '/photo-contest-form') return 'Participate in Photo Contest | Thrill Blazers';
  if (clean === '/video-contest-form') return 'Participate in Video Contest | Thrill Blazers';
  if (clean === '/media-coverage') return 'Media Coverage | Thrill Blazers';
  if (clean === '/refund-cancellation-policy') return 'Refund & Cancellation Policy | Thrill Blazers';
  if (clean === '/privacy-and-cookies') return 'Privacy and Cookies | Thrill Blazers';
  if (clean === '/terms-of-service') return 'Terms Of Service | Thrill Blazers';
  if (clean === '/general-terms-conditions') return 'General Terms & Conditions | Thrill Blazers';
  if (clean === '/login') return 'Login | Thrill Blazers';
  if (clean === '/register') return 'Sign Up | Thrill Blazers';
  if (clean === '/account') return 'My Account & Thrill Wallet | Thrill Blazers';

  const catMatch = clean.match(/^\/category\/([^/]+)\/trips$/);
  if (catMatch) {
    const cat = CATEGORIES[catMatch[1]];
    return `${cat ? cat.name : 'Category'} | Thrill Blazers`;
  }
  const tripMatch = clean.match(/^\/tour-detail\/([^/]+)$/);
  if (tripMatch) {
    const trip = TRIPS.find((t) => t.slug === tripMatch[1]);
    return `${trip ? trip.title : 'Trip Detail'} | Thrill Blazers`;
  }
  return 'Thrill Blazers - Adventure Treks & Tours';
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(getInitialRoute);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [state, setState] = useState<PersistedState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PersistedState;
        return {
          ...parsed,
          contestEntries:
            parsed.contestEntries && parsed.contestEntries.length > 0
              ? parsed.contestEntries
              : INITIAL_CONTEST_ENTRIES,
        };
      }
    } catch {
      // fallback to clean state
    }
    return {
      user: null,
      walletBalance: 0,
      walletLedger: [],
      wishlist: ['manali-kasol-thrill-blazers-way', 'spiti-biking-trip'],
      bookings: [],
      contestEntries: INITIAL_CONTEST_ENTRIES,
      votedIds: [],
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    document.title = resolvePageTitle(path);
  }, [path]);

  useEffect(() => {
    const onHashChange = () => {
      setPath(getInitialRoute());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3600);
  };

  const navigate = (to: string) => {
    const target = to.startsWith('/') ? to : `/${to}`;
    if (window.location.hash !== `#${target}`) {
      window.location.hash = target;
    } else {
      setPath(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setSearchOpen(false);
  };

  const login = (email: string, name?: string, phone?: string) => {
    const derivedName =
      name && name.trim()
        ? name.trim()
        : email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    setState((prev) => {
      const isFirstTime = prev.walletLedger.length === 0;
      const welcomeBonus = isFirstTime ? 300 : 0;
      return {
        ...prev,
        user: {
          name: derivedName,
          email: email.trim(),
          phone: phone?.trim() || '+91 98250 11223',
          isTbhMember: prev.user?.isTbhMember ?? false,
          joinedDate: new Date().toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
        },
        walletBalance: prev.walletBalance + welcomeBonus,
        walletLedger: isFirstTime
          ? [
              {
                id: `tx-${Date.now()}`,
                date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
                description: 'Thrill Blazers Welcome Credit',
                amount: 300,
                type: 'credit',
              },
            ]
          : prev.walletLedger,
      };
    });
    showToast(`Welcome back, ${derivedName}!`);
  };

  const logout = () => {
    setState((prev) => ({ ...prev, user: null }));
    showToast('Signed out of your Thrill Blazers account.');
    navigate('/');
  };

  const joinTbhClub = () => {
    setState((prev) => {
      const activeUser: UserProfile = prev.user ?? {
        name: 'Explorer Member',
        email: 'member@thrillblazers.in',
        phone: '+91 98250 11223',
        isTbhMember: true,
        joinedDate: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      };
      if (prev.user?.isTbhMember) {
        return prev;
      }
      return {
        ...prev,
        user: { ...activeUser, isTbhMember: true },
        walletBalance: prev.walletBalance + 300,
        walletLedger: [
          {
            id: `tx-tbh-${Date.now()}`,
            date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
            description: 'TBH Club Joining Bonus (+2 trip vouchers worth ₹1,000 each)',
            amount: 300,
            type: 'credit',
          },
          ...prev.walletLedger,
        ],
      };
    });
    showToast('Welcome to TBH Club! ₹300 credited to your Thrill Wallet.');
  };

  const toggleWishlist = (slug: string) => {
    setState((prev) => {
      const exists = prev.wishlist.includes(slug);
      const next = exists ? prev.wishlist.filter((s) => s !== slug) : [...prev.wishlist, slug];
      return { ...prev, wishlist: next };
    });
  };

  const createBooking = (booking: Omit<BookingRecord, 'id' | 'bookedOn' | 'status'>): BookingRecord => {
    const record: BookingRecord = {
      ...booking,
      id: `TB-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'Confirmed',
      bookedOn: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setState((prev) => {
      const activeUser = prev.user ?? {
        name: 'Explorer Guest',
        email: 'guest@thrillblazers.in',
        phone: '+91 96 247 247 96',
        isTbhMember: false,
        joinedDate: record.bookedOn,
      };
      const nextLedger = [...prev.walletLedger];
      if (booking.walletUsed > 0) {
        nextLedger.unshift({
          id: `tx-book-${Date.now()}`,
          date: record.bookedOn,
          description: `Applied to booking ${record.id} (${booking.tripTitle})`,
          amount: booking.walletUsed,
          type: 'debit',
        });
      }
      return {
        ...prev,
        user: activeUser,
        walletBalance: Math.max(0, prev.walletBalance - booking.walletUsed),
        walletLedger: nextLedger,
        bookings: [record, ...prev.bookings],
      };
    });
    showToast(`Booking ${record.id} confirmed! Check Booking History.`);
    return record;
  };

  const cancelBooking = (id: string, daysBeforeTrip: number) => {
    const target = state.bookings.find((b) => b.id === id);
    if (!target) return { refundAmount: 0, message: 'Booking not found.' };

    // Per verified policy: Rs 500 booking token is non-refundable; tiers: >=30d 90%, 21-29d 75%, 15-19d 50%, <=14d 0%
    const refundableBase = Math.max(0, target.amountPaid - 500);
    let pct = 0;
    if (daysBeforeTrip >= 30) pct = 0.9;
    else if (daysBeforeTrip >= 21) pct = 0.75;
    else if (daysBeforeTrip >= 15) pct = 0.5;
    else pct = 0;

    const refundAmount = Math.round(refundableBase * pct);

    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) => (b.id === id ? { ...b, status: 'Cancelled' } : b)),
      walletBalance: prev.walletBalance + refundAmount,
      walletLedger:
        refundAmount > 0
          ? [
              {
                id: `tx-ref-${Date.now()}`,
                date: new Date().toLocaleDateString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                }),
                description: `Cancellation refund for ${target.id} (${Math.round(pct * 100)}% after ₹500 token)`,
                amount: refundAmount,
                type: 'credit',
              },
              ...prev.walletLedger,
            ]
          : prev.walletLedger,
    }));

    const message =
      refundAmount > 0
        ? `Cancelled. ₹${refundAmount.toLocaleString('en-IN')} credited to Thrill Wallet (within 72 working hours policy).`
        : 'Cancelled. Within 14 days or token-only booking is non-refundable per policy.';
    showToast(message);
    return { refundAmount, message };
  };

  const rescheduleBooking = (id: string, newBatchDate: string) => {
    const target = state.bookings.find((b) => b.id === id);
    if (!target) return { fee: 0, message: 'Booking not found.' };
    const fee = Math.round(target.totalAmount * 0.25);

    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.id === id ? { ...b, batchDate: newBatchDate, status: 'Rescheduled' } : b
      ),
    }));

    const message = `Rescheduled to ${newBatchDate} (25% reschedule charge: ₹${fee.toLocaleString('en-IN')}). Cancellation right relinquished per policy.`;
    showToast(message);
    return { fee, message };
  };

  const voteContestEntry = (id: string) => {
    setState((prev) => {
      const already = prev.votedIds.includes(id);
      return {
        ...prev,
        votedIds: already ? prev.votedIds.filter((v) => v !== id) : [...prev.votedIds, id],
        contestEntries: prev.contestEntries.map((entry) =>
          entry.id === id ? { ...entry, votes: entry.votes + (already ? -1 : 1) } : entry
        ),
      };
    });
  };

  const addContestEntry = (entry: Omit<ContestEntry, 'id' | 'votes' | 'date'>) => {
    const created: ContestEntry = {
      ...entry,
      id: `c-${Date.now()}`,
      votes: 1,
      date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
    };
    setState((prev) => ({
      ...prev,
      contestEntries: [created, ...prev.contestEntries],
      votedIds: [...prev.votedIds, created.id],
    }));
    showToast('Your contest entry has been published to the Contest Gallery!');
  };

  return (
    <AppContext.Provider
      value={{
        path,
        navigate,
        searchOpen,
        setSearchOpen,
        user: state.user,
        login,
        logout,
        walletBalance: state.walletBalance,
        walletLedger: state.walletLedger,
        joinTbhClub,
        wishlist: state.wishlist,
        toggleWishlist,
        bookings: state.bookings,
        createBooking,
        cancelBooking,
        rescheduleBooking,
        contestEntries: state.contestEntries,
        votedIds: state.votedIds,
        voteContestEntry,
        addContestEntry,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
