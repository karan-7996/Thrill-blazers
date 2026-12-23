import React, { useEffect, useRef, useState } from 'react';

const VIDEO_SRC =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/175fbbcd-e50a-480c-bab2-ca16d4678322.mp4';
const POSTER_SRC =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/726b168c-da47-4682-a255-cc3e02f89bae.jpg';

const REVEAL_DURATION = 2100;
const HOLD_AFTER_REVEAL = 700;
const EXIT_DURATION = 650;

const S_CURVES: Array<{ d: string; strokeWidth: number; opacity: number }> = [
  { d: 'M -80,980 C 260,820 580,900 940,620 C 1220,400 1380,260 1560,60', strokeWidth: 2.2, opacity: 0.78 },
  { d: 'M -120,880 C 200,740 500,820 840,560 C 1140,340 1320,180 1560,-20', strokeWidth: 1.5, opacity: 0.65 },
  { d: 'M -40,1040 C 340,860 640,780 1000,520 C 1280,310 1410,160 1580,10', strokeWidth: 3.1, opacity: 0.72 },
  { d: 'M 40,1080 C 380,920 710,840 1080,580 C 1320,410 1450,280 1620,110', strokeWidth: 1.8, opacity: 0.68 },
  { d: 'M -100,760 C 180,620 460,680 780,440 C 1060,230 1240,110 1480,-60', strokeWidth: 2.8, opacity: 0.62 },
  { d: 'M -60,640 C 240,520 520,560 820,350 C 1090,160 1260,40 1460,-80', strokeWidth: 1.3, opacity: 0.58 },
  { d: 'M 140,1060 C 460,860 760,720 1120,480 C 1360,320 1470,210 1600,60', strokeWidth: 3.8, opacity: 0.82 },
  { d: 'M 260,1080 C 560,910 860,760 1190,540 C 1410,390 1500,260 1640,140', strokeWidth: 1.4, opacity: 0.60 },
  { d: 'M -140,520 C 140,410 400,460 700,260 C 960,90 1160,-10 1380,-100', strokeWidth: 2.0, opacity: 0.66 },
  { d: 'M 380,1060 C 660,890 960,740 1260,510 C 1440,370 1540,290 1660,190', strokeWidth: 2.5, opacity: 0.74 },
  { d: 'M -20,920 C 290,770 590,720 910,490 C 1180,290 1350,150 1540,-10', strokeWidth: 1.2, opacity: 0.56 },
  { d: 'M 80,820 C 370,660 670,610 990,390 C 1240,210 1390,90 1560,-50', strokeWidth: 3.4, opacity: 0.70 },
  { d: 'M 520,1080 C 780,930 1050,820 1320,620 C 1480,500 1560,390 1680,270', strokeWidth: 1.9, opacity: 0.64 },
  { d: 'M -90,410 C 160,300 420,330 690,170 C 910,40 1100,-40 1320,-120', strokeWidth: 2.7, opacity: 0.61 },
  { d: 'M 190,1020 C 500,820 800,660 1150,410 C 1380,250 1490,130 1620,-20', strokeWidth: 1.6, opacity: 0.75 },
];

interface WildPreloaderProps {
  onComplete: () => void;
}

export const WildPreloader: React.FC<WildPreloaderProps> = ({ onComplete }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const wordRowRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [exiting, setExiting] = useState(false);
  const [mutedIcon, setMutedIcon] = useState(true);
  const finishedRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const animationsRef = useRef<Animation[]>([]);

  const triggerExit = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setExiting(true);
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, EXIT_DURATION);
    timersRef.current.push(doneTimer);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      triggerExit();
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }

    let cancelled = false;

    const startTimeline = () => {
      if (cancelled) return;

      const paper = paperRef.current;
      const wordRow = wordRowRef.current;
      const pill = pillRef.current;
      const hairline = hairlineRef.current;
      const icons = iconsRef.current;
      const video = videoRef.current;

      if (!paper || !wordRow || !pill || !hairline || !icons) return;

      if (video) {
        video.play().catch(() => {
          // Ignore autoplay promise rejections if browser blocks autoplay
        });
      }

      const isMobile = window.innerWidth <= 720;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const fs = isMobile ? Math.min(vw * 0.34, vh * 0.165) : Math.min(vh * 0.196, vw * 0.132);

      const finalWidth = isMobile ? Math.max(120, vw - 40) : 3.62 * fs;
      const finalHeight = isMobile ? finalWidth / 1.85 : 1.81 * fs;

      // Cancel any prior animations
      animationsRef.current.forEach((anim) => anim.cancel());
      animationsRef.current = [];

      const timing: KeyframeAnimationOptions = {
        duration: REVEAL_DURATION,
        fill: 'forwards',
        easing: 'linear',
      };

      if (isMobile) {
        pill.style.width = `${finalWidth}px`;
        const pillHeightAnim = pill.animate(
          [
            {
              height: '1.5px',
              clipPath: 'inset(0 50%)',
              offset: 0,
              easing: 'cubic-bezier(.5,0,.3,1)',
            },
            {
              height: '1.5px',
              clipPath: 'inset(0 0%)',
              offset: 0.14,
              easing: 'cubic-bezier(.5,0,.3,1)',
            },
            {
              height: `${finalHeight * 0.1}px`,
              clipPath: 'inset(0 0%)',
              offset: 0.3,
              easing: 'cubic-bezier(.45,0,.3,1)',
            },
            {
              height: `${finalHeight * 0.55}px`,
              clipPath: 'inset(0 0%)',
              offset: 0.58,
              easing: 'cubic-bezier(.4,0,.2,1)',
            },
            {
              height: `${finalHeight}px`,
              clipPath: 'inset(0 0%)',
              offset: 1,
            },
          ],
          timing
        );
        animationsRef.current.push(pillHeightAnim);

        const gapAnim = wordRow.animate(
          [
            { gap: '0.03em', offset: 0 },
            { gap: '0.03em', offset: 0.14, easing: 'cubic-bezier(.45,0,.3,1)' },
            { gap: '0.06em', offset: 0.58, easing: 'cubic-bezier(.4,0,.2,1)' },
            { gap: '0.1em', offset: 1 },
          ],
          timing
        );
        animationsRef.current.push(gapAnim);
      } else {
        pill.style.height = `${finalHeight}px`;
        const pillWidthAnim = pill.animate(
          [
            {
              width: `${0.012 * fs}px`,
              clipPath: 'inset(50% 0)',
              offset: 0,
              easing: 'cubic-bezier(.5,0,.3,1)',
            },
            {
              width: `${0.012 * fs}px`,
              clipPath: 'inset(0% 0)',
              offset: 0.14,
              easing: 'cubic-bezier(.5,0,.3,1)',
            },
            {
              width: `${0.16 * fs}px`,
              clipPath: 'inset(0% 0)',
              offset: 0.3,
              easing: 'cubic-bezier(.45,0,.3,1)',
            },
            {
              width: `${1.81 * fs}px`,
              clipPath: 'inset(0% 0)',
              offset: 0.58,
              easing: 'cubic-bezier(.4,0,.2,1)',
            },
            {
              width: `${finalWidth}px`,
              clipPath: 'inset(0% 0)',
              offset: 1,
            },
          ],
          timing
        );
        animationsRef.current.push(pillWidthAnim);

        const gapAnim = wordRow.animate(
          [
            { gap: '0.026em', offset: 0 },
            { gap: '0.026em', offset: 0.14, easing: 'cubic-bezier(.45,0,.3,1)' },
            { gap: '0.05em', offset: 0.58, easing: 'cubic-bezier(.4,0,.2,1)' },
            { gap: '0.085em', offset: 1 },
          ],
          timing
        );
        animationsRef.current.push(gapAnim);
      }

      // Hairline grey overlay fades out between 14% and 30% (never fading the video itself)
      const hairlineAnim = hairline.animate(
        [
          { opacity: 1, offset: 0 },
          { opacity: 1, offset: 0.14, easing: 'ease-out' },
          { opacity: 0, offset: 0.3 },
          { opacity: 0, offset: 1 },
        ],
        timing
      );
      animationsRef.current.push(hairlineAnim);

      // Soft paper background & white sweeping S-curves fade in between 45% and 78%
      const paperAnim = paper.animate(
        [
          { opacity: 0, offset: 0 },
          { opacity: 0, offset: 0.45, easing: 'cubic-bezier(.4,0,.2,1)' },
          { opacity: 1, offset: 0.78 },
          { opacity: 1, offset: 1 },
        ],
        timing
      );
      animationsRef.current.push(paperAnim);

      // Tiny white line icons inside the pill fade in after 80%
      const iconsAnim = icons.animate(
        [
          { opacity: 0, offset: 0 },
          { opacity: 0, offset: 0.8, easing: 'ease-out' },
          { opacity: 1, offset: 1 },
        ],
        timing
      );
      animationsRef.current.push(iconsAnim);

      const exitTimer = window.setTimeout(() => {
        if (!cancelled) triggerExit();
      }, REVEAL_DURATION + HOLD_AFTER_REVEAL);
      timersRef.current.push(exitTimer);
    };

    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    fontsReady.then(() => {
      if (!cancelled) {
        requestAnimationFrame(startTimeline);
      }
    });

    const onResize = () => {
      if (finishedRef.current) return;
      animationsRef.current.forEach((anim) => anim.finish());
      const pill = pillRef.current;
      if (!pill) return;
      const isMobile = window.innerWidth <= 720;
      const fs = isMobile
        ? Math.min(window.innerWidth * 0.34, window.innerHeight * 0.165)
        : Math.min(window.innerHeight * 0.196, window.innerWidth * 0.132);
      const finalWidth = isMobile ? Math.max(120, window.innerWidth - 40) : 3.62 * fs;
      const finalHeight = isMobile ? finalWidth / 1.85 : 1.81 * fs;
      pill.style.width = `${finalWidth}px`;
      pill.style.height = `${finalHeight}px`;
      pill.style.clipPath = 'inset(0)';
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('resize', onResize);
      timersRef.current.forEach((id) => window.clearTimeout(id));
      animationsRef.current.forEach((anim) => anim.cancel());
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className={`wild-preloader ${exiting ? 'wild-preloader--exiting' : ''}`}
      role="status"
      aria-label="Loading"
    >
      {/* Paper background with sweeping white S-curves */}
      <div ref={paperRef} className="wild-preloader__paper" aria-hidden="true">
        <svg
          className="wild-preloader__curves"
          viewBox="0 0 1440 960"
          preserveAspectRatio="none"
        >
          {S_CURVES.map((curve, idx) => (
            <path
              key={idx}
              d={curve.d}
              fill="none"
              stroke="#ffffff"
              strokeWidth={curve.strokeWidth}
              strokeOpacity={curve.opacity}
              strokeLinecap="round"
            />
          ))}
        </svg>
      </div>

      {/* Centered hero word split around expanding video pill */}
      <div className="wild-preloader__stage">
        <div ref={wordRowRef} className="wild-preloader__row">
          <span className="wild-preloader__half">WI</span>

          <div ref={pillRef} className="wild-preloader__pill">
            <video
              ref={videoRef}
              className="wild-preloader__video"
              src={VIDEO_SRC}
              poster={POSTER_SRC}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
            />

            {/* Hairline grey overlay — fades out so video itself stays 100% opaque */}
            <div ref={hairlineRef} className="wild-preloader__hairline" aria-hidden="true" />

            {/* Subtle breeze (left) & speaker (right) line icons */}
            <div ref={iconsRef} className="wild-preloader__icons">
              <span className="wild-preloader__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                  <path d="M3 8h11.5a2.5 2.5 0 1 0-2.5-2.5" />
                  <path d="M3 12h15a2.5 2.5 0 1 1-2.5 2.5" />
                  <path d="M3 16h8.5a2 2 0 1 1-2 2" />
                </svg>
              </span>

              <button
                type="button"
                className="wild-preloader__icon wild-preloader__icon--btn"
                aria-label={mutedIcon ? 'Unmute visual indicator' : 'Mute visual indicator'}
                onClick={() => setMutedIcon((prev) => !prev)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5 6.5 9H3v6h3.5L11 19V5Z" />
                  {!mutedIcon ? (
                    <>
                      <path d="M15.2 8.8a4.5 4.5 0 0 1 0 6.4" />
                      <path d="M18 6a8.5 8.5 0 0 1 0 12" />
                    </>
                  ) : (
                    <path d="m15.5 9.5 5 5m0-5-5 5" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          <span className="wild-preloader__half">LD</span>
        </div>
      </div>

      {/* Unobtrusive skip trigger */}
      <button
        type="button"
        onClick={triggerExit}
        className="wild-preloader__skip"
      >
        Skip
      </button>
    </div>
  );
};
