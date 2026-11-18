import React from 'react';
import { Award, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BRAND_CONTACT } from '../data/brandData';
import { ASSETS } from '../data/trips';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { navigate } = useApp();

  return (
    <footer className="bg-[#1d1a1c] text-[#e7ddd8] border-t border-white/10">
      <div
        className="py-16"
        style={{
          paddingLeft: 'clamp(20px, 9.5vw, 170px)',
          paddingRight: 'clamp(20px, 9.5vw, 170px)',
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-block bg-white/95 rounded-[10px] px-3.5 py-2 shadow-sm"
            >
              <img
                src={ASSETS.logo}
                alt="Thrill Blazers Logo"
                className="h-9 w-auto object-contain"
              />
            </button>
            <p className="text-sm leading-relaxed text-[#c6b9b4]">
              Thrill Blazers tries to make sure that travelers can get the real essence of the
              natural beauty of Mother Nature. We at THRILL BLAZERS believe in building a strong
              relationship with our clients by maintaining transparency with respect to quality
              service as well as safety.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#f7d9c6]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#f39419]" />
                ISO 9001:2015 Certified
              </span>
              <span className="text-white/25">·</span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Award className="w-4 h-4 text-[#f39419]" />
                ATOAI Allied Registered
              </span>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif-gilda text-lg text-[#f7d9c6]">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#c6b9b4]">
              {[
                { label: 'Treks & Tours', to: '/treks-tours' },
                { label: 'Tours', to: '/tours' },
                { label: 'Activities', to: '/activities' },
                { label: 'Customize Thrill', to: '/customize-thrill' },
                { label: 'TBH Club', to: '/tbh-club' },
                { label: 'Thrill Diaries', to: '/thrill-diaries' },
                { label: 'Travel Agent?', to: '/travel-agent' },
              ].map((item) => (
                <li key={item.to}>
                  <button
                    type="button"
                    onClick={() => navigate(item.to)}
                    className="hover:text-[#f39419] transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif-gilda text-lg text-[#f7d9c6]">Support</h3>
            <ul className="space-y-2.5 text-sm text-[#c6b9b4]">
              {[
                { label: 'About Us', to: '/about-us' },
                { label: 'Why Thrillblazers?', to: '/why-thrillblazers' },
                { label: 'Contact', to: '/contact' },
                { label: 'FAQs', to: '/faqs' },
                { label: 'Refund & Cancellation Policy', to: '/refund-cancellation-policy' },
                { label: 'Privacy and Cookies', to: '/privacy-and-cookies' },
                { label: 'Terms Of Service', to: '/terms-of-service' },
                { label: 'General Terms & Conditions', to: '/general-terms-conditions' },
              ].map((item) => (
                <li key={item.to}>
                  <button
                    type="button"
                    onClick={() => navigate(item.to)}
                    className="hover:text-[#f39419] transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif-gilda text-lg text-[#f7d9c6]">Connect With Us</h3>
            <div className="space-y-3 text-sm text-[#c6b9b4]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#f39419] shrink-0 mt-1" />
                <span>{BRAND_CONTACT.address}</span>
              </p>
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="flex items-center gap-2.5 hover:text-[#f39419] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#f39419] shrink-0" />
                <span>{BRAND_CONTACT.email}</span>
              </a>
              <a
                href="tel:+919624724796"
                className="flex items-center gap-2.5 hover:text-[#f39419] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#f39419] shrink-0" />
                <span>{BRAND_CONTACT.phone}</span>
              </a>
            </div>

            <div className="pt-2 flex items-center gap-4 text-xs font-semibold text-[#f7d9c6]">
              <a
                href={BRAND_CONTACT.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#f39419] transition-colors"
              >
                Facebook
              </a>
              <span className="text-white/25">/</span>
              <a
                href={BRAND_CONTACT.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#f39419] transition-colors"
              >
                Instagram
              </a>
              <span className="text-white/25">/</span>
              <a
                href={BRAND_CONTACT.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#f39419] transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9b8f8b]">
          <p>Copyrights © 2026 Thrill Blazers. All rights reserved.</p>
          <p>Vadodara, Gujarat, India · Adventure Partner: Decathlon</p>
        </div>
      </div>
    </footer>
  );
};
