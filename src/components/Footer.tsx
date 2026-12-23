import React, { useEffect, useRef } from 'react';
import { ASSETS } from '../data/trips';
import { BRAND_CONTACT } from '../data/brandData';
import { useApp } from '../context/AppContext';

const FOOTER_VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260928_144832_2b6b23aa-4416-4fcb-9df4-132349c59edc.mp4';

const FOOTER_NAV_ITEMS = [
  { label: 'Treks & Tours', to: '/treks-tours' },
  { label: 'Tours', to: '/tours' },
  { label: 'Activities', to: '/activities' },
  { label: 'Customize Thrill', to: '/customize-thrill' },
  { label: 'TBH Club', to: '/tbh-club' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Thrill Diaries', to: '/thrill-diaries' },
  { label: 'Contact', to: '/contact' },
];

export const Footer: React.FC = () => {
  const { navigate } = useApp();
  const videoRef = useRef<HTMLVideoElement>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.removeAttribute('autoplay');
      video.pause();
      return;
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              video.play().catch(() => {
                // Ignore browser autoplay promise rejections
              });
            } else {
              video.pause();
            }
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(video);
      return () => observer.disconnect();
    }
  }, []);

  return (
    <footer className="meridian-footer" aria-label="Thrill Blazers Footer">
      {/* Background Video FIRST in DOM, visual order: 2 below content */}
      <video
        ref={videoRef}
        className="meridian-footer__video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
      >
        <source src={FOOTER_VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Content Block SECOND in DOM, visual order: 1 at top */}
      <div className="meridian-footer__content">
        {/* Official Thrill Blazers Logo Lockup */}
        <div className="meridian-footer__logo-wrap">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="meridian-footer__logo-btn"
            aria-label="Thrill Blazers home"
          >
            <img
              src={ASSETS.logo}
              alt="Thrill Blazers — Explore the Unknown"
              className="meridian-footer__logo"
            />
          </button>
        </div>

        {/* Single-line Tagline */}
        <p className="meridian-footer__tagline">
          The scenic route to explore the unknown. Certified Himalayan treks, biking tours, and
          adventures from Vadodara to the peaks.
        </p>

        {/* (d) 8-Item Dotted Navigation (4x2 on tablet, 2x4 on mobile) */}
        <nav className="meridian-footer__nav" aria-label="Footer">
          <ul>
            {FOOTER_NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <button type="button" onClick={() => navigate(item.to)}>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Quiet Policy & Contact Strip */}
        <div className="meridian-footer__legal">
          <button type="button" onClick={() => navigate('/refund-cancellation-policy')}>
            Refund Policy
          </button>
          <span aria-hidden="true">·</span>
          <button type="button" onClick={() => navigate('/privacy-and-cookies')}>
            Privacy &amp; Cookies
          </button>
          <span aria-hidden="true">·</span>
          <button type="button" onClick={() => navigate('/terms-of-service')}>
            Terms of Service
          </button>
          <span aria-hidden="true">·</span>
          <button type="button" onClick={() => navigate('/general-terms-conditions')}>
            General Terms
          </button>
          <span aria-hidden="true">·</span>
          <a href={`mailto:${BRAND_CONTACT.email}`}>{BRAND_CONTACT.email}</a>
          <span aria-hidden="true">·</span>
          <a href="tel:+919624724796">{BRAND_CONTACT.phone}</a>
        </div>

        {/* (e) Copyright */}
        <p className="meridian-footer__copy">
          © <span>{currentYear}</span> Thrill Blazers · ISO 9001:2015 &amp; ATOAI Registered ·
          Vadodara, Gujarat.
        </p>
      </div>
    </footer>
  );
};
