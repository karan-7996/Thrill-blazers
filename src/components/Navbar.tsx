import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, Search, User, Wallet, X } from 'lucide-react';
import { ASSETS } from '../data/trips';
import { useApp } from '../context/AppContext';

interface NavbarProps {
  forceSolid?: boolean;
  onLogoClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ forceSolid = false, onLogoClick }) => {
  const { path, navigate, setSearchOpen, user, walletBalance } = useApp();
  const [scrolledPast30, setScrolledPast30] = useState(false);
  const [visitorsOpen, setVisitorsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const isHome = path === '/' || path === '';
  const isSolid = forceSolid || !isHome || scrolledPast30;

  useEffect(() => {
    const onScroll = () => {
      setScrolledPast30(window.scrollY > window.innerHeight * 0.3);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setVisitorsOpen(false);
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVisitorsOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const go = (to: string) => {
    setVisitorsOpen(false);
    setMenuOpen(false);
    if (onLogoClick) onLogoClick();
    navigate(to);
  };

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[50] h-[74px] flex items-center justify-between"
      style={{
        paddingLeft: 'clamp(20px, 9.5vw, 170px)',
        paddingRight: 'clamp(20px, 9.5vw, 170px)',
        backgroundColor: isSolid ? 'rgba(247, 217, 198, 0.86)' : 'transparent',
        backdropFilter: isSolid ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: isSolid ? 'blur(14px)' : 'none',
        color: isSolid ? '#1d1a1c' : 'rgba(255, 255, 255, 0.92)',
        borderBottom: isSolid
          ? '1px solid rgba(29, 26, 28, 0.08)'
          : '1px solid rgba(255, 255, 255, 0.28)',
        transition:
          'background-color 0.5s ease, color 0.5s ease, border-color 0.5s ease',
      }}
    >
      {/* LEFT SIDE: Thrill Blazers Logo | 1x42px divider | Visitors chevron */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={() => {
            if (onLogoClick) onLogoClick();
            navigate('/');
          }}
          className="flex items-center gap-2.5 focus:outline-none group shrink-0"
          aria-label="Thrill Blazers Home"
        >
          <span
            className="inline-flex items-center rounded-[8px] px-2 py-1 transition-all duration-500"
            style={{
              backgroundColor: isSolid ? 'transparent' : 'rgba(255,255,255,0.92)',
            }}
          >
            <img
              src={ASSETS.logo}
              alt="Thrill Blazers"
              className="h-[30px] sm:h-[34px] w-auto object-contain"
            />
          </span>
        </button>

        {/* 1 x 42px vertical divider at 45% opacity with 28px margins (hidden <= 640px) */}
        <span
          aria-hidden="true"
          className="hidden sm:block w-[1px] h-[42px] mx-[24px] lg:mx-[28px] opacity-45"
          style={{ backgroundColor: 'currentColor' }}
        />

        {/* Visitors dropdown (hidden <= 640px) */}
        <div className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => {
              setVisitorsOpen((v) => !v);
              setMenuOpen(false);
            }}
            className="flex items-center gap-1.5 text-[12.5px] font-medium whitespace-nowrap hover:opacity-80 transition-opacity"
          >
            <span>Visitors</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                visitorsOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {visitorsOpen && (
            <div
              className="popover-in absolute left-0 top-[calc(100%+18px)] w-[360px] bg-white text-[#1d1a1c] rounded-[18px] p-5 grid grid-cols-2 gap-4 z-50"
              style={{ boxShadow: '0 24px 60px rgba(70,40,35,0.22)' }}
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a7f83] mb-2.5">
                  Expeditions
                </p>
                <ul className="space-y-2 text-[13.5px]">
                  <li>
                    <button type="button" onClick={() => go('/treks-tours')} className="hover:text-[#f39419]">
                      Treks & Tours
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('/tours')} className="hover:text-[#f39419]">
                      Tours
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('/activities')} className="hover:text-[#f39419]">
                      Activities
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('/category/leh-ladakh/trips')} className="hover:text-[#f39419]">
                      Leh Ladakh
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('/category/kedarnath/trips')} className="hover:text-[#f39419]">
                      Kedarnath
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('/category/rajsthan/trips')} className="hover:text-[#f39419]">
                      Rajasthan
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('/category/classic-kerala/trips')} className="hover:text-[#f39419]">
                      Classic Kerala
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a7f83] mb-2.5">
                  Thrill Blazers
                </p>
                <ul className="space-y-2 text-[13.5px]">
                  <li>
                    <button type="button" onClick={() => go('/customize-thrill')} className="hover:text-[#f39419]">
                      Customize Thrill
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('/why-thrillblazers')} className="hover:text-[#f39419]">
                      Why Thrillblazers?
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('/tbh-club')} className="hover:text-[#f39419]">
                      TBH Club
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('/about-us')} className="hover:text-[#f39419]">
                      About Us
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('/thrill-diaries')} className="hover:text-[#f39419]">
                      Thrill Diaries
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('/contest-gallery')} className="hover:text-[#f39419]">
                      Contest Gallery
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('/media-coverage')} className="hover:text-[#f39419]">
                      Media Coverage
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CENTRE: Three links at 14.5px with 44px gap (hidden <= 1000px) */}
      <nav className="hidden lg:flex items-center gap-[44px] text-[14.5px] font-medium">
        <button
          type="button"
          onClick={() => go('/treks-tours')}
          className="nav-wipe-link whitespace-nowrap shrink-0"
        >
          Treks & Tours
        </button>
        <button
          type="button"
          onClick={() => go('/activities')}
          className="nav-wipe-link whitespace-nowrap shrink-0"
        >
          Where to go
        </button>
        <button
          type="button"
          onClick={() => go('/contact')}
          className="nav-wipe-link whitespace-nowrap shrink-0"
        >
          Contact Us
        </button>
      </nav>

      {/* RIGHT SIDE: "Travel Agent?" (hidden <=1000px), thin globe icon, pill button */}
      <div className="flex items-center gap-4 shrink-0 relative">
        <button
          type="button"
          onClick={() => go('/travel-agent')}
          className="hidden lg:inline-block text-[14px] font-medium whitespace-nowrap hover:opacity-80 transition-opacity"
        >
          Travel Agent?
        </button>

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Search destinations"
          className="w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
        >
          <Globe className="w-[18px] h-[18px] stroke-[1.5]" />
        </button>

        {/* Pill button: 1.5px border, 9px radius, hamburger + 22px filled circle with user silhouette */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen((v) => !v);
            setVisitorsOpen(false);
          }}
          aria-label="Open menu and account"
          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[9px] transition-opacity hover:opacity-85"
          style={{
            border: `1.5px solid ${isSolid ? 'rgba(29,26,28,0.55)' : 'rgba(255,255,255,0.75)'}`,
          }}
        >
          {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          <span
            className="w-[22px] h-[22px] rounded-full flex items-center justify-center"
            style={{
              backgroundColor: isSolid ? '#1d1a1c' : 'rgba(255,255,255,0.92)',
              color: isSolid ? '#ffffff' : '#1d1a1c',
            }}
          >
            <User className="w-3 h-3" />
          </span>
        </button>

        {/* Full Thrill Blazers Menu & Account Popover */}
        {menuOpen && (
          <div
            className="popover-in absolute right-0 top-[calc(100%+14px)] w-[290px] bg-white text-[#1d1a1c] rounded-[18px] p-4 z-50 space-y-3"
            style={{ boxShadow: '0 24px 60px rgba(70,40,35,0.22)' }}
          >
            {user ? (
              <button
                type="button"
                onClick={() => go('/account')}
                className="w-full p-3 rounded-[12px] bg-[#fdf0e7] flex items-center justify-between text-left hover:bg-[#fbe7da] transition-colors"
              >
                <div>
                  <p className="text-sm font-bold text-[#1d1a1c]">{user.name}</p>
                  <p className="text-xs text-[#5c5156]">Booking History & Profile</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#f39419] tabular-nums">
                  <Wallet className="w-3.5 h-3.5" />₹{walletBalance}
                </span>
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2 pb-2 border-b border-[#f0e3db]">
                <button
                  type="button"
                  onClick={() => go('/login')}
                  className="py-2 rounded-[10px] border border-[#1d1a1c] text-xs font-semibold text-[#1d1a1c] hover:bg-[#1d1a1c] hover:text-white transition-colors"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => go('/register')}
                  className="py-2 rounded-[10px] bg-[#f39419] text-xs font-semibold text-white hover:bg-[#dc8210] transition-colors"
                >
                  Sign Up
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              className="w-full px-3 py-2 rounded-[10px] bg-[#f6f3f4] text-xs font-semibold text-[#1d1a1c] flex items-center gap-2 hover:bg-[#fbe7da]"
            >
              <Search className="w-3.5 h-3.5" />
              Search Treks, Tours & Budget
            </button>

            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13px] pt-1">
              {[
                { label: 'Treks & Tours', to: '/treks-tours' },
                { label: 'Tours', to: '/tours' },
                { label: 'Activities', to: '/activities' },
                { label: 'Customize Thrill', to: '/customize-thrill' },
                { label: 'TBH Club', to: '/tbh-club' },
                { label: 'Why Thrillblazers?', to: '/why-thrillblazers' },
                { label: 'About Us', to: '/about-us' },
                { label: 'Thrill Diaries', to: '/thrill-diaries' },
                { label: 'Contest Gallery', to: '/contest-gallery' },
                { label: 'Photo Contest', to: '/photo-contest-form' },
                { label: 'Video Contest', to: '/video-contest-form' },
                { label: 'Media Coverage', to: '/media-coverage' },
                { label: 'Travel Agent?', to: '/travel-agent' },
                { label: 'FAQs', to: '/faqs' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => go(item.to)}
                  className="text-left py-1 text-[#5c5156] hover:text-[#1d1a1c] font-medium truncate"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
