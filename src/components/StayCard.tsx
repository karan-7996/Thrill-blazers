import React, { useState } from 'react';
import { Heart, MapPin, Star } from 'lucide-react';
import { Trip } from '../data/trips';
import { useApp } from '../context/AppContext';

interface StayCardProps {
  trip: Trip;
  index?: number;
  visible?: boolean;
  onCardClick?: (trip: Trip, rect: DOMRect) => void;
}

export const StayCard: React.FC<StayCardProps> = ({
  trip,
  index = 0,
  visible = true,
  onCardClick,
}) => {
  const { wishlist, toggleWishlist, navigate, showToast } = useApp();
  const [popping, setPopping] = useState(false);
  const isLiked = wishlist.includes(trip.slug);

  const handleHeart = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(trip.slug);
    setPopping(true);
    window.setTimeout(() => setPopping(false), 360);
    showToast(isLiked ? `Removed ${trip.title}` : `Saved ${trip.title} to wishlist`);
  };

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (onCardClick) {
      onCardClick(trip, rect);
    } else {
      navigate(`/tour-detail/${trip.slug}`);
    }
  };

  const colDelay = (index % 4) * 90;

  return (
    <article
      data-clickable="true"
      onClick={handleClick}
      className="group relative aspect-[203/268] rounded-[12px] overflow-hidden bg-[#2b2226] select-none transition-all duration-500"
      style={{
        boxShadow: '0 12px 30px rgba(110, 60, 50, 0.16)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : 'translateY(40px)',
        transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${colDelay}ms, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${colDelay}ms, box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1)`,
      }}
    >
      {/* Lift wrapper on hover */}
      <div className="w-full h-full relative transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
        {/* Full-bleed Photo */}
        <img
          src={trip.image}
          alt={trip.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
        />

        {/* Bottom Darkening Gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,14,18,0.06) 0%, rgba(20,14,18,0.02) 42%, rgba(20,14,18,0.48) 74%, rgba(20,14,18,0.84) 100%)',
          }}
        />

        {/* Top-Left Price Pill (rgba(255,255,255,.82), 6px blur, 6px radius, 11.5px text) */}
        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-[6px] text-[11.5px] font-semibold text-[#1d1a1c] tabular-nums"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.82)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
          }}
        >
          ₹{trip.price.toLocaleString('en-IN')}
          <span className="opacity-60 font-medium">/{trip.duration}</span>
        </div>

        {/* Top-Right 30px White Heart Button */}
        <button
          type="button"
          onClick={handleHeart}
          aria-label={isLiked ? 'Remove from favorites' : 'Save to favorites'}
          className={`absolute top-3 right-3 w-[30px] h-[30px] rounded-full bg-white/95 flex items-center justify-center shadow-sm transition-transform ${
            popping ? 'heart-pop' : ''
          }`}
        >
          <Heart
            className="w-3.5 h-3.5 transition-colors"
            style={{
              color: isLiked ? '#ff4d5e' : '#1d1a1c',
              fill: isLiked ? '#ff4d5e' : 'none',
            }}
          />
        </button>

        {/* Bottom-Left Text */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white space-y-1">
          <h3 className="font-sans text-[15.5px] font-semibold leading-snug line-clamp-2 drop-shadow-sm">
            {trip.title}
          </h3>
          <div className="flex items-center gap-1 text-[11.5px] text-white/85">
            <MapPin className="w-3 h-3 shrink-0 opacity-90" />
            <span className="truncate">{trip.location}</span>
          </div>
          <div className="flex items-center gap-1.5 pt-0.5">
            <div className="flex items-center gap-0.5">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star
                  key={s}
                  className="w-3 h-3"
                  style={{ color: '#f7c325', fill: '#f7c325' }}
                />
              ))}
            </div>
            <span className="text-[11.5px] font-medium text-white/90 tabular-nums">4,8</span>
          </div>
        </div>
      </div>
    </article>
  );
};
