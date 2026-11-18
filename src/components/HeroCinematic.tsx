import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  Send,
  Users,
} from 'lucide-react';
import { ASSETS } from '../data/trips';

const CLOUD_IMG =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_6590354a-216c-40a2-9f84-93abe97dc7b1.png&w=2400&q=85';

interface SlideConfig {
  id: number;
  photo: string;
  photoPos: string;
  titleLines: string[];
  twoLine?: boolean;
  captionTitle: string;
  captionDesc: string;
  thumbIndex: number; // 0 = top, 1 = middle, 2 = bottom
}

const SLIDES: SlideConfig[] = [
  {
    id: 0,
    photo: ASSETS.heroHimalaya,
    photoPos: 'center 62%',
    titleLines: ['EXPLORE THE UNKNOWN'],
    captionTitle: 'Discover Himalayas',
    captionDesc:
      'Guided Himalayan treks, valley crossovers and snow trails curated by Thrill Blazers',
    thumbIndex: 2, // Bottom thumbnail lit on slide 1
  },
  {
    id: 1,
    photo: ASSETS.ladakhBiking,
    photoPos: 'center 55%',
    titleLines: ['FIND YOUR NEXT TREK'],
    captionTitle: 'Biking & Tours',
    captionDesc:
      'Conquer Umling La, Spiti Valley, Kashmir and royal Rajasthan camps with full backup',
    thumbIndex: 1, // Middle thumbnail lit on slide 2
  },
  {
    id: 2,
    photo: ASSETS.kedarnathValley,
    photoPos: 'center 40%',
    titleLines: ['THRILL', 'BLAZERS'],
    twoLine: true,
    captionTitle: 'Sacred Trails',
    captionDesc:
      'Explore through the eyes of Thrill Blazers across Kedarnath, Tungnath and Char Dham',
    thumbIndex: 0, // Top thumbnail lit on slide 3
  },
];

const THUMBNAILS = [
  { slideIdx: 2, label: 'Kedarnath Valley', image: ASSETS.kedarnathValley },
  { slideIdx: 1, label: 'Ladakh & Spiti Biking', image: ASSETS.ladakhBiking },
  { slideIdx: 0, label: 'Himalayan Ridges', image: ASSETS.heroHimalaya },
];

const DESTINATIONS = [
  'All Destinations',
  'Himachal Pradesh',
  'Ladakh',
  'Uttarakhand',
  'Jammu & Kashmir',
  'Rajasthan',
  'Kerala',
  'International',
];

export interface HeroSearchState {
  destination: string;
  checkIn: Date | null;
  checkOut: Date | null;
  adults: number;
  children: number;
}

interface HeroCinematicProps {
  search: HeroSearchState;
  onSearchChange: (next: HeroSearchState) => void;
  onSubmitSearch: () => void;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function formatShortDate(d: Date | null): string {
  if (!d) return 'Add date';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export const HeroCinematic: React.FC<HeroCinematicProps> = ({
  search,
  onSearchChange,
  onSubmitSearch,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);
  const [wipeProgress, setWipeProgress] = useState(1); // 0..1 during wipe
  const [isWiping, setIsWiping] = useState(false);

  // Intro & caption reveal flags
  const [introTitle, setIntroTitle] = useState(false);
  const [introThumbs, setIntroThumbs] = useState(false);
  const [introSearch, setIntroSearch] = useState(false);
  const [captionVisible, setCaptionVisible] = useState(false);

  // Viewport dimensions for exact right-rail math
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440));
  const [vh, setVh] = useState(() => (typeof window !== 'undefined' ? window.innerHeight : 900));

  // Ken Burns & pointer parallax refs
  const livePhotoRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const cloudBottomRef = useRef<HTMLDivElement>(null);
  const cloudTopRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const mouseRef = useRef({ x: 0, y: 0 });
  const kenStartRef = useRef<number>(performance.now());
  const wipeRafRef = useRef<number | null>(null);
  const captionTimerRef = useRef<number | null>(null);

  // Search bar interactive popovers
  const [activeField, setActiveField] = useState<'dest' | 'in' | 'out' | 'guests'>('in');
  const [openPopover, setOpenPopover] = useState<'dest' | 'calendar' | 'guests' | null>(null);
  const [calMonth, setCalMonth] = useState(() => new Date(2026, 11, 1)); // Dec 2026
  const searchBarRef = useRef<HTMLDivElement>(null);

  // Resize listener
  useEffect(() => {
    const onResize = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Intro choreography (Section 4.5)
  useEffect(() => {
    const t1 = window.setTimeout(() => setIntroTitle(true), 250);
    const t2 = window.setTimeout(() => setIntroThumbs(true), 350);
    const t3 = window.setTimeout(() => setIntroSearch(true), 420);
    const t4 = window.setTimeout(() => setCaptionVisible(true), 900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, []);

  // Close popovers on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (searchBarRef.current && !searchBarRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  // Soft misty right-to-left wipe transition (Section 4.4)
  const triggerSlide = useCallback(
    (nextIdx: number) => {
      if (nextIdx === activeSlide) return;
      if (wipeRafRef.current) cancelAnimationFrame(wipeRafRef.current);
      if (captionTimerRef.current) window.clearTimeout(captionTimerRef.current);

      setPrevSlide(activeSlide);
      setActiveSlide(nextIdx);
      setIsWiping(true);
      setWipeProgress(0);
      setCaptionVisible(false);

      const start = performance.now();
      const duration = 1250;

      captionTimerRef.current = window.setTimeout(() => {
        setCaptionVisible(true);
      }, 650);

      const tick = (now: number) => {
        const raw = Math.min(1, (now - start) / duration);
        const eased = easeInOutCubic(raw);
        setWipeProgress(eased);
        if (raw < 1) {
          wipeRafRef.current = requestAnimationFrame(tick);
        } else {
          setIsWiping(false);
          setPrevSlide(null);
          setWipeProgress(1);
          kenStartRef.current = performance.now();
        }
      };

      wipeRafRef.current = requestAnimationFrame(tick);
    },
    [activeSlide]
  );

  // Auto-advance every 5.2s
  useEffect(() => {
    const id = window.setInterval(() => {
      triggerSlide((activeSlide + 1) % SLIDES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [activeSlide, triggerSlide]);

  // Ken Burns + pointer parallax on active photo when not wiping
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    let rafId = 0;
    const loop = (now: number) => {
      if (!isWiping && livePhotoRef.current) {
        const elapsedSec = Math.min(12, (now - kenStartRef.current) / 1000);
        const scale = 1.04 + elapsedSec * 0.0035;
        const px = -mouseRef.current.x * 0.6;
        const py = -mouseRef.current.y * 0.5;
        livePhotoRef.current.style.transform = `translate3d(${px}%, ${py}%, 0) scale(${scale.toFixed(4)})`;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, [isWiping]);

  // Scroll choreography (Section 4.6)
  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      const winH = window.innerHeight || 800;
      if (stackRef.current) {
        stackRef.current.style.transform = `translate3d(0, ${sy * 0.42}px, 0)`;
      }
      if (cloudBottomRef.current) {
        const sc = 1 + (0.35 * sy) / winH;
        cloudBottomRef.current.style.transform = `translate3d(0, ${-sy * 0.38}px, 0) scale(${sc.toFixed(4)})`;
      }
      if (cloudTopRef.current) {
        const op = Math.min(1, Math.max(0, sy / (0.45 * winH)));
        cloudTopRef.current.style.opacity = `${op.toFixed(3)}`;
        cloudTopRef.current.style.transform = `translate3d(0, ${-sy * 0.18}px, 0) scaleY(-1)`;
      }
      if (railRef.current) {
        const railOp = Math.max(0, 1 - sy / (0.5 * winH));
        railRef.current.style.transform = `translate3d(0, ${sy * 0.2}px, 0)`;
        railRef.current.style.opacity = `${railOp.toFixed(3)}`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Right-rail geometry calculation (Section 4.3)
  const railGeom = useMemo(() => {
    const heroH = Math.max(680, vh);
    const activeSize = Math.min(190, Math.max(96, vw * 0.113));
    const inactiveSize = Math.min(92, Math.max(46, vw * 0.054));
    const gap = Math.max(8, vw * 0.009);
    const centerX = vw * 0.855;
    const startY = 74 + heroH * 0.085;
    const activeThumbIdx = SLIDES[activeSlide].thumbIndex;

    let y = startY;
    const items = THUMBNAILS.map((t, idx) => {
      const isActive = idx === activeThumbIdx;
      const size = isActive ? activeSize : inactiveSize;
      const top = y;
      const left = centerX - size / 2;
      const cy = top + size / 2;
      y += size + gap;
      return { ...t, idx, isActive, size, top, left, cy };
    });

    const activeItem = items[activeThumbIdx];
    const innerR = activeSize / 2 + vw * 0.05;
    const outerR = activeSize / 2 + vw * 0.108;
    const connLen = Math.max(40, vw * 0.047);
    const connRight = centerX - activeSize / 2 - vw * 0.008;
    const connLeft = connRight - connLen;
    const barHeight = Math.max(84, vw * 0.065);

    return {
      items,
      activeItem,
      centerX,
      innerR,
      outerR,
      connLen,
      connLeft,
      barHeight,
    };
  }, [vw, vh, activeSlide]);

  // Calendar grid generation (Monday first)
  const calendarDays = useMemo(() => {
    const year = calMonth.getFullYear();
    const month = calMonth.getMonth();
    const first = new Date(year, month, 1);
    const startOffset = (first.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [calMonth]);

  const handleDateClick = (day: Date) => {
    if (!search.checkIn || (search.checkIn && search.checkOut)) {
      onSearchChange({ ...search, checkIn: day, checkOut: null });
      setActiveField('out');
    } else if (day > search.checkIn) {
      onSearchChange({ ...search, checkOut: day });
      setActiveField('guests');
      setOpenPopover('guests');
    } else {
      onSearchChange({ ...search, checkIn: day, checkOut: null });
    }
  };

  // Wipe mask math (Section 4.4)
  const p = wipeProgress;
  const opaqueStop = p * 135 - 35;
  const midStop = p * 135 - 17.5;
  const transStop = p * 135;
  const wipeMask = isWiping
    ? `linear-gradient(to left, rgba(0,0,0,1) ${opaqueStop.toFixed(2)}%, rgba(0,0,0,0.6) ${midStop.toFixed(2)}%, rgba(0,0,0,0) ${transStop.toFixed(2)}%)`
    : undefined;

  const mistOpacity = isWiping ? Math.sin(Math.PI * p) * 0.95 : 0;
  const mistLeftPercent = 100 - midStop;

  const renderSlide = (idx: number, role: 'base' | 'incoming') => {
    const slide = SLIDES[idx];
    const isIncoming = role === 'incoming' && isWiping;
    const isOutgoing = role === 'base' && isWiping;

    const photoTransform = isIncoming
      ? `translate3d(${(1 - p) * 2}%, 0, 0) scale(${(1.12 - p * 0.08).toFixed(4)})`
      : isOutgoing
        ? `translate3d(${-p * 2}%, 0, 0) scale(${(1.04 + p * 0.05).toFixed(4)})`
        : 'translate3d(0, 0, 0) scale(1.04)';

    const isMobile = vw <= 640;

    return (
      <div
        key={`${role}-${idx}`}
        className="absolute inset-0 overflow-hidden"
        style={{
          zIndex: role === 'incoming' ? 3 : 2,
          WebkitMaskImage: isIncoming ? wipeMask : undefined,
          maskImage: isIncoming ? wipeMask : undefined,
        }}
      >
        {/* Photo Layer (inset -3%, base scale 1.04) */}
        <div
          ref={role === 'incoming' || (!isWiping && role === 'base') ? livePhotoRef : undefined}
          className="absolute -inset-[3%] bg-cover will-change-transform"
          style={{
            backgroundImage: `url("${slide.photo}")`,
            backgroundPosition: slide.photoPos,
            transform: photoTransform,
          }}
        />

        {/* Top Mauve Tint */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(84,64,74,0.42) 0%, rgba(84,64,74,0.08) 26%, transparent 46%)',
          }}
        />

        {/* Giant Frosted-Metal Gradient Title inside slide */}
        <div
          className="absolute pointer-events-none select-none z-[4]"
          style={{
            left: isMobile ? '5vw' : slide.twoLine ? '7vw' : '2.6vw',
            top: slide.twoLine ? 'calc(74px + 5vh)' : 'calc(74px + 3.2vh)',
            maxWidth: isMobile ? '80vw' : 'none',
          }}
        >
          {slide.titleLines.map((line, lineIdx) => {
            const words = line.split(' ');
            return (
              <div
                key={line}
                className="font-sans font-bold uppercase"
                style={{
                  fontSize: isMobile
                    ? '13.5vw'
                    : slide.twoLine
                      ? '9.6vw'
                      : '8.25vw',
                  lineHeight: slide.twoLine ? 0.95 : 0.9,
                  whiteSpace: isMobile ? 'normal' : 'nowrap',
                  letterSpacing: '-0.02em',
                }}
              >
                {words.map((word, wIdx) => {
                  const globalWordIdx = lineIdx * 3 + wIdx;
                  return (
                    <span
                      key={`${word}-${wIdx}`}
                      className="inline-block overflow-hidden align-top mr-[0.22em]"
                    >
                      <span
                        className="hero-giant-word"
                        style={{
                          transform: introTitle ? 'translateY(0%)' : 'translateY(105%)',
                          transition: `transform 1.15s cubic-bezier(0.16, 1, 0.3, 1) ${globalWordIdx * 90}ms`,
                        }}
                      >
                        {word}
                      </span>
                    </span>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const totalGuests = search.adults + search.children;
  const guestsLabel =
    totalGuests > 0 ? `${totalGuests} ${totalGuests === 1 ? 'guest' : 'guests'}` : 'Add guests';

  return (
    <section
      className="relative w-full h-screen min-h-[680px] overflow-hidden select-none"
      aria-label="Thrill Blazers Cinematic Hero"
    >
      {/* 4.1 Slide Stack (scroll parallax +0.42 * scrollY) */}
      <div ref={stackRef} className="absolute inset-0 will-change-transform">
        {isWiping && prevSlide !== null ? (
          <>
            {renderSlide(prevSlide, 'base')}
            {renderSlide(activeSlide, 'incoming')}
          </>
        ) : (
          renderSlide(activeSlide, 'base')
        )}

        {/* Riding Mist Band along the wipe edge */}
        {isWiping && (
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 pointer-events-none z-[5]"
            style={{
              width: '34vw',
              left: `${mistLeftPercent}%`,
              transform: 'translateX(-50%)',
              opacity: mistOpacity,
              background:
                'radial-gradient(ellipse at center, rgba(255,236,226,0.75) 0%, rgba(255,236,226,0.35) 45%, transparent 74%)',
              filter: 'blur(10px)',
            }}
          />
        )}
      </div>

      {/* 4.2 Top Cloud Layer (flipped vertically, fades in on scroll) */}
      <div
        ref={cloudTopRef}
        aria-hidden="true"
        className="absolute -left-[4%] -right-[4%] pointer-events-none z-[6]"
        style={{
          top: '-30%',
          height: '80%',
          opacity: 0,
          mixBlendMode: 'screen',
          transform: 'scaleY(-1)',
          WebkitMaskImage:
            'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 38%, rgba(0,0,0,1) 100%)',
          maskImage:
            'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 38%, rgba(0,0,0,1) 100%)',
        }}
      >
        <div
          className="w-full h-full bg-cover bg-bottom"
          style={{ backgroundImage: `url("${CLOUD_IMG}")` }}
        />
      </div>

      {/* 4.2 Bottom Cloud Bank (volumetric drifting screen-blended) */}
      <div
        ref={cloudBottomRef}
        aria-hidden="true"
        className="absolute -left-[4%] -right-[4%] -bottom-[6%] h-[78%] pointer-events-none z-[7] will-change-transform"
        style={{ mixBlendMode: 'screen' }}
      >
        {/* Back mirrored drifting cloud */}
        <div
          className="cloud-back absolute inset-0 bg-cover bg-bottom opacity-85"
          style={{
            backgroundImage: `url("${CLOUD_IMG}")`,
            WebkitMaskImage:
              'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 38%, rgba(0,0,0,1) 100%)',
            maskImage:
              'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 38%, rgba(0,0,0,1) 100%)',
          }}
        />
        {/* Front drifting cloud */}
        <div
          className="cloud-front absolute inset-0 bg-cover bg-bottom"
          style={{
            backgroundImage: `url("${CLOUD_IMG}")`,
            WebkitMaskImage:
              'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 38%, rgba(0,0,0,1) 100%)',
            maskImage:
              'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 38%, rgba(0,0,0,1) 100%)',
          }}
        />
      </div>

      {/* 4.2 Bottom Peach Fade Overlay (lowest 46% melting seamlessly into #f7d9c6) */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-0 h-[46%] pointer-events-none z-[8]"
        style={{
          background:
            'linear-gradient(180deg, rgba(247,217,198,0) 0%, rgba(247,217,198,0.45) 45%, rgba(247,217,198,0.92) 82%, #f7d9c6 100%)',
        }}
      />

      {/* 4.3 Right Rail: Concentric Rings, Round Thumbnails, Connector & Caption */}
      <div ref={railRef} className="absolute inset-0 pointer-events-none z-[9] will-change-transform">
        {/* Two thin concentric rings centred on active thumbnail */}
        {[railGeom.innerR, railGeom.outerR].map((radius, rIdx) => (
          <div
            key={rIdx}
            aria-hidden="true"
            className="absolute rounded-full pointer-events-none"
            style={{
              width: `${radius * 2}px`,
              height: `${radius * 2}px`,
              left: `${railGeom.centerX - radius}px`,
              top: `${railGeom.activeItem.cy - radius}px`,
              border: '1.6px solid rgba(255,255,255,0.5)',
              opacity: introThumbs ? 1 : 0,
              transition:
                'top 0.9s cubic-bezier(0.65,0,0.35,1), left 0.9s cubic-bezier(0.65,0,0.35,1), width 0.9s cubic-bezier(0.65,0,0.35,1), height 0.9s cubic-bezier(0.65,0,0.35,1), opacity 0.8s ease 0.45s',
            }}
          />
        ))}

        {/* Three round thumbnails */}
        {railGeom.items.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => triggerSlide(item.slideIdx)}
            aria-label={`View slide: ${item.label}`}
            className="absolute rounded-full pointer-events-auto group focus:outline-none"
            style={{
              top: `${item.top}px`,
              left: `${item.left}px`,
              width: `${item.size}px`,
              height: `${item.size}px`,
              transform: introThumbs ? 'scale(1)' : 'scale(0)',
              transition: `top 0.9s cubic-bezier(0.65,0,0.35,1), left 0.9s cubic-bezier(0.65,0,0.35,1), width 0.9s cubic-bezier(0.65,0,0.35,1), height 0.9s cubic-bezier(0.65,0,0.35,1), transform 0.7s cubic-bezier(0.16,1,0.3,1) ${item.idx * 140}ms`,
            }}
          >
            {/* Active 9px outer halo ring */}
            <span
              aria-hidden="true"
              className="absolute -inset-[9px] rounded-full pointer-events-none transition-opacity duration-500"
              style={{
                border: '1.5px solid rgba(255,255,255,0.55)',
                opacity: item.isActive ? 1 : 0,
              }}
            />
            <span
              className="block w-full h-full rounded-full overflow-hidden transition-transform duration-300 group-hover:scale-[1.07]"
              style={{
                border: '3px solid rgba(255,255,255,0.92)',
                boxShadow: '0 10px 26px rgba(60,30,30,0.28)',
              }}
            >
              <img
                src={item.image}
                alt={item.label}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </span>
          </button>
        ))}

        {/* Horizontal Connector Line (hidden <= 640px) */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute h-[3px] rounded-full bg-white/95"
          style={{
            width: `${railGeom.connLen}px`,
            left: `${railGeom.connLeft}px`,
            top: `${railGeom.activeItem.cy - 1.5}px`,
            transformOrigin: 'right center',
            transform: captionVisible ? 'scaleX(1)' : 'scaleX(0)',
            transition:
              'transform 0.55s cubic-bezier(0.16,1,0.3,1), top 0.9s cubic-bezier(0.65,0,0.35,1)',
          }}
        />

        {/* Caption Block anchored left of connector (hidden <= 640px) */}
        <div
          className="hidden sm:flex items-center gap-4 absolute text-right"
          style={{
            right: `${vw - railGeom.connLeft + 18}px`,
            top: `${railGeom.activeItem.cy}px`,
            transform: 'translateY(-50%)',
            transition: 'top 0.9s cubic-bezier(0.65,0,0.35,1)',
          }}
        >
          <div
            className="text-white"
            style={{
              clipPath: captionVisible ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              transition: 'clip-path 0.9s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <h2
              className="font-sans font-light text-white leading-tight whitespace-nowrap"
              style={{
                fontSize: 'clamp(26px, 2.75vw, 40px)',
                textShadow: '0 4px 18px rgba(40,22,28,0.35)',
              }}
            >
              {SLIDES[activeSlide].captionTitle}
            </h2>
            <p
              className="mt-1.5 text-white/88 max-w-[250px] ml-auto leading-snug"
              style={{
                fontSize: 'clamp(12px, 1vw, 14.5px)',
                textShadow: '0 2px 10px rgba(40,22,28,0.35)',
              }}
            >
              {SLIDES[activeSlide].captionDesc}
            </p>
          </div>
          {/* Vertical 3px white bar growing from top */}
          <div
            aria-hidden="true"
            className="w-[3px] rounded-full bg-white/95 shrink-0"
            style={{
              height: `${railGeom.barHeight}px`,
              transformOrigin: 'top center',
              transform: captionVisible ? 'scaleY(1)' : 'scaleY(0)',
              transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)',
            }}
          />
        </div>
      </div>

      {/* 5. Floating White Search Bar (z-index above clouds) */}
      <div
        ref={searchBarRef}
        className="absolute left-1/2 z-[15] bottom-[16vh] sm:bottom-[calc(20vh+2px)]"
        style={{
          width: 'min(900px, calc(100% - 40px))',
          transform: introSearch
            ? 'translate(-50%, 0px)'
            : 'translate(-50%, 30px)',
          opacity: introSearch ? 1 : 0,
          transition:
            'transform 1s cubic-bezier(0.16,1,0.3,1), opacity 1s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div
          className="relative rounded-[26px] p-2 sm:h-[90px] flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-1"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.93)',
            boxShadow: '0 18px 60px rgba(120, 70, 60, 0.16)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {/* 4 Search Fields (2x2 grid on <= 640px, flex row on > 640px) */}
          <div className="grid grid-cols-2 sm:flex sm:flex-1 items-center gap-1.5 sm:gap-1">
            {/* Field 1: Destination (1.35x wider) */}
            <button
              type="button"
              onMouseEnter={() => setActiveField('dest')}
              onClick={() => {
                setActiveField('dest');
                setOpenPopover(openPopover === 'dest' ? null : 'dest');
              }}
              className="sm:flex-[1.35] h-[64px] sm:h-[72px] px-4 rounded-[14px] text-left flex flex-col justify-center transition-all duration-300"
              style={{
                backgroundColor:
                  activeField === 'dest' || openPopover === 'dest' ? '#ffffff' : 'transparent',
                boxShadow:
                  activeField === 'dest' || openPopover === 'dest'
                    ? '0 8px 24px rgba(120,80,70,0.14)'
                    : 'none',
              }}
            >
              <span className="flex items-center gap-2 text-[17px] sm:text-[21px] font-medium text-[#1d1a1c] leading-tight">
                <MapPin className="w-4 h-4 text-[#1d1a1c] shrink-0 stroke-[1.6]" />
                <span className="truncate">
                  {search.destination === 'All Destinations' ? 'Himalayas' : search.destination}
                </span>
              </span>
              <span className="text-[12px] sm:text-[13px] text-[#8a7f83] pl-6 truncate">
                Choose the destination
              </span>
            </button>

            {/* Field 2: Check in (starts raised) */}
            <button
              type="button"
              onMouseEnter={() => setActiveField('in')}
              onClick={() => {
                setActiveField('in');
                setOpenPopover(openPopover === 'calendar' ? null : 'calendar');
              }}
              className="sm:flex-1 h-[64px] sm:h-[72px] px-4 rounded-[14px] text-left flex flex-col justify-center transition-all duration-300"
              style={{
                backgroundColor:
                  activeField === 'in' || openPopover === 'calendar' ? '#ffffff' : 'transparent',
                boxShadow:
                  activeField === 'in' || openPopover === 'calendar'
                    ? '0 8px 24px rgba(120,80,70,0.14)'
                    : 'none',
              }}
            >
              <span className="flex items-center gap-2 text-[17px] sm:text-[21px] font-medium text-[#1d1a1c] leading-tight">
                <CalendarIcon className="w-4 h-4 text-[#1d1a1c] shrink-0 stroke-[1.6]" />
                <span>Check in</span>
              </span>
              <span className="text-[12px] sm:text-[13px] text-[#8a7f83] pl-6">
                {formatShortDate(search.checkIn)}
              </span>
            </button>

            {/* Field 3: Check out */}
            <button
              type="button"
              onMouseEnter={() => setActiveField('out')}
              onClick={() => {
                setActiveField('out');
                setOpenPopover(openPopover === 'calendar' ? null : 'calendar');
              }}
              className="sm:flex-1 h-[64px] sm:h-[72px] px-4 rounded-[14px] text-left flex flex-col justify-center transition-all duration-300"
              style={{
                backgroundColor:
                  activeField === 'out' ? '#ffffff' : 'transparent',
                boxShadow:
                  activeField === 'out'
                    ? '0 8px 24px rgba(120,80,70,0.14)'
                    : 'none',
              }}
            >
              <span className="flex items-center gap-2 text-[17px] sm:text-[21px] font-medium text-[#1d1a1c] leading-tight">
                <CalendarIcon className="w-4 h-4 text-[#1d1a1c] shrink-0 stroke-[1.6]" />
                <span>Check out</span>
              </span>
              <span className="text-[12px] sm:text-[13px] text-[#8a7f83] pl-6">
                {formatShortDate(search.checkOut)}
              </span>
            </button>

            {/* Field 4: Visitors */}
            <button
              type="button"
              onMouseEnter={() => setActiveField('guests')}
              onClick={() => {
                setActiveField('guests');
                setOpenPopover(openPopover === 'guests' ? null : 'guests');
              }}
              className="sm:flex-1 h-[64px] sm:h-[72px] px-4 rounded-[14px] text-left flex flex-col justify-center transition-all duration-300"
              style={{
                backgroundColor:
                  activeField === 'guests' || openPopover === 'guests' ? '#ffffff' : 'transparent',
                boxShadow:
                  activeField === 'guests' || openPopover === 'guests'
                    ? '0 8px 24px rgba(120,80,70,0.14)'
                    : 'none',
              }}
            >
              <span className="flex items-center gap-2 text-[17px] sm:text-[21px] font-medium text-[#1d1a1c] leading-tight">
                <Users className="w-4 h-4 text-[#1d1a1c] shrink-0 stroke-[1.6]" />
                <span>Visitors</span>
              </span>
              <span className="text-[12px] sm:text-[13px] text-[#8a7f83] pl-6">{guestsLabel}</span>
            </button>
          </div>

          {/* Black 40px square send button (full-width on <=640px) */}
          <button
            type="button"
            onClick={() => {
              setOpenPopover(null);
              onSubmitSearch();
            }}
            aria-label="Search trips"
            className="w-full sm:w-[40px] h-[42px] sm:h-[40px] sm:mr-3 rounded-[11px] bg-[#1d1a1c] text-white flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-110 hover:-rotate-8"
          >
            <Send className="w-4 h-4" />
          </button>

          {/* POPOVER 1: Destination Picker */}
          {openPopover === 'dest' && (
            <div
              className="popover-in absolute left-2 top-[calc(100%+10px)] w-64 bg-white rounded-[18px] p-3 z-30"
              style={{ boxShadow: '0 24px 60px rgba(70,40,35,0.22)' }}
            >
              <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8a7f83]">
                Thrill Blazers Regions
              </p>
              <div className="space-y-0.5">
                {DESTINATIONS.map((dest) => (
                  <button
                    key={dest}
                    type="button"
                    onClick={() => {
                      onSearchChange({ ...search, destination: dest });
                      setActiveField('in');
                      setOpenPopover('calendar');
                    }}
                    className={`w-full text-left px-3 py-2 rounded-[10px] text-sm transition-colors ${
                      search.destination === dest
                        ? 'bg-[#1d1a1c] text-white font-semibold'
                        : 'text-[#1d1a1c] hover:bg-[#fbe7da]/70'
                    }`}
                  >
                    {dest}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* POPOVER 2: Calendar Date-Range Picker */}
          {openPopover === 'calendar' && (
            <div
              className="popover-in absolute left-1/2 -translate-x-1/2 top-[calc(100%+10px)] w-[300px] bg-white rounded-[18px] p-5 z-30"
              style={{ boxShadow: '0 24px 60px rgba(70,40,35,0.22)' }}
            >
              <div className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  onClick={() =>
                    setCalMonth(new Date(calMonth.getFullYear(), calMonth.getMonth() - 1, 1))
                  }
                  className="w-7 h-7 rounded-full hover:bg-[#fbe7da] flex items-center justify-center text-[#1d1a1c]"
                  aria-label="Previous month"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-sm font-semibold text-[#1d1a1c]">
                  {calMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setCalMonth(new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 1))
                  }
                  className="w-7 h-7 rounded-full hover:bg-[#fbe7da] flex items-center justify-center text-[#1d1a1c]"
                  aria-label="Next month"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-y-1 text-center text-[11px] font-semibold text-[#8a7f83] mb-1.5">
                {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-y-1">
                {calendarDays.map((day, idx) => {
                  if (!day) return <div key={`empty-${idx}`} className="h-[34px]" />;
                  const t = day.getTime();
                  const inTime = search.checkIn?.getTime();
                  const outTime = search.checkOut?.getTime();
                  const isStart = inTime === t;
                  const isEnd = outTime === t;
                  const isBetween =
                    inTime !== undefined && outTime !== undefined && t > inTime && t < outTime;
                  const isDisabled =
                    inTime !== undefined && outTime === undefined && t < inTime;

                  return (
                    <button
                      key={t}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleDateClick(day)}
                      className={`h-[34px] text-xs font-medium tabular-nums transition-colors ${
                        isStart || isEnd
                          ? 'bg-[#1d1a1c] text-white rounded-[8px] font-semibold'
                          : isBetween
                            ? 'bg-[#f7d9c6]/70 text-[#1d1a1c]'
                            : isDisabled
                              ? 'text-[#8a7f83]/40'
                              : 'text-[#1d1a1c] hover:bg-[#fbe7da] rounded-[8px]'
                      }`}
                    >
                      {day.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* POPOVER 3: Visitors Stepper */}
          {openPopover === 'guests' && (
            <div
              className="popover-in absolute right-2 top-[calc(100%+10px)] w-72 bg-white rounded-[18px] p-5 z-30 space-y-4"
              style={{ boxShadow: '0 24px 60px rgba(70,40,35,0.22)' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#1d1a1c]">Adults</p>
                  <p className="text-xs text-[#8a7f83]">Ages 13 or above</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onSearchChange({ ...search, adults: Math.max(1, search.adults - 1) })
                    }
                    className="w-8 h-8 rounded-full border border-[#d6c9c2] flex items-center justify-center hover:border-[#1d1a1c]"
                    aria-label="Decrease adults"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-semibold w-5 text-center tabular-nums">
                    {search.adults}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onSearchChange({ ...search, adults: Math.min(12, search.adults + 1) })
                    }
                    className="w-8 h-8 rounded-full border border-[#d6c9c2] flex items-center justify-center hover:border-[#1d1a1c]"
                    aria-label="Increase adults"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#f0e3db]">
                <div>
                  <p className="text-sm font-semibold text-[#1d1a1c]">Children</p>
                  <p className="text-xs text-[#8a7f83]">Ages 2–12</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onSearchChange({ ...search, children: Math.max(0, search.children - 1) })
                    }
                    className="w-8 h-8 rounded-full border border-[#d6c9c2] flex items-center justify-center hover:border-[#1d1a1c]"
                    aria-label="Decrease children"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-semibold w-5 text-center tabular-nums">
                    {search.children}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onSearchChange({ ...search, children: Math.min(8, search.children + 1) })
                    }
                    className="w-8 h-8 rounded-full border border-[#d6c9c2] flex items-center justify-center hover:border-[#1d1a1c]"
                    aria-label="Increase children"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
