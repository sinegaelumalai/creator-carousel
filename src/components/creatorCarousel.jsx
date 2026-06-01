import { useState, useEffect, useCallback } from 'react';
import { creators } from '../components/creators.js';

const TOTAL = creators.length;

function StarRating({ count }) {
  return (
    <div className="flex gap-1 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`text-lg ${i < count ? 'text-yellow-400' : 'text-gray-600'}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function CreatorCard({ creator, position, onClick }) {
  const isCenter = position === 0;
  const isAdjacent = Math.abs(position) === 1;
  const isOuter = Math.abs(position) === 2;
  const isHidden = Math.abs(position) > 2;

  if (isHidden) return null;

  const getStyles = () => {
    const base = {
      position: 'absolute',
      transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      cursor: isCenter ? 'default' : 'pointer',
      transformOrigin: 'center bottom',
    };

    if (isCenter) {
      return {
        ...base,
        zIndex: 30,
        transform: 'translateX(-50%) scale(1)',
        left: '50%',
        width: '240px',
        opacity: 1,
        filter: 'none',
      };
    }
    if (position === -1) {
      return {
        ...base,
        zIndex: 20,
        transform: 'translateX(-50%) rotate(-8deg) scale(0.82)',
        left: 'calc(50% - 190px)',
        width: '200px',
        opacity: 0.92,
        filter: 'blur(0.3px)',
      };
    }
    if (position === 1) {
      return {
        ...base,
        zIndex: 20,
        transform: 'translateX(-50%) rotate(8deg) scale(0.82)',
        left: 'calc(50% + 190px)',
        width: '200px',
        opacity: 0.92,
        filter: 'blur(0.3px)',
      };
    }
    if (position === -2) {
      return {
        ...base,
        zIndex: 10,
        transform: 'translateX(-50%) rotate(-16deg) scale(0.65)',
        left: 'calc(50% - 340px)',
        width: '180px',
        opacity: 0.7,
        filter: 'blur(1px)',
      };
    }
    if (position === 2) {
      return {
        ...base,
        zIndex: 10,
        transform: 'translateX(-50%) rotate(16deg) scale(0.65)',
        left: 'calc(50% + 340px)',
        width: '180px',
        opacity: 0.7,
        filter: 'blur(1px)',
      };
    }
  };

  const cardHeight = isCenter ? '340px' : isAdjacent ? '290px' : '260px';

  return (
    <div style={getStyles()} onClick={() => !isCenter && onClick(position)}>
      <div
        className="relative overflow-hidden select-none"
        style={{
          borderRadius: '28px',
          height: cardHeight,
          boxShadow: isCenter
            ? '0 30px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)'
            : '0 15px 40px rgba(0,0,0,0.5)',
        }}
      >
        {/* Background image */}
        <img
          src={creator.image}
          alt={creator.title}
          className="w-full h-full object-cover"
          draggable={false}
        />

        {/* Dark overlay gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(0,0,0,0.85) 40%, rgba(0,0,0,0.15) 75%, transparent 100%)',
          }}
        />

        {/* Tag badge */}
        <div
          className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs"
          style={{ backgroundColor: creator.tagColor, fontSize: '9px' }}
        >
          {creator.tag}
        </div>

        {/* Stars (center only) */}
        {isCenter && (
          <div className="absolute top-4 left-4">
            <StarRating count={creator.stars} />
          </div>
        )}

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3
            className="text-white font-bold mb-1"
            style={{ fontSize: isCenter ? '18px' : '14px' }}
          >
            {creator.title}
          </h3>
          <p
            className="text-gray-300 leading-snug"
            style={{ fontSize: isCenter ? '13px' : '11px' }}
          >
            {creator.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CreatorCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const navigate = useCallback(
    (dir) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setActiveIndex((prev) => (prev + dir + TOTAL) % TOTAL);
      setTimeout(() => setIsAnimating(false), 520);
    },
    [isAnimating]
  );

  const handleCardClick = (position) => {
    if (position !== 0) navigate(position);
  };

  // Keyboard nav
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [navigate]);

  const getPosition = (index) => {
    let pos = index - activeIndex;
    if (pos > TOTAL / 2) pos -= TOTAL;
    if (pos < -TOTAL / 2) pos += TOTAL;
    return pos;
  };

  return (
    <section
      className="min-h-screen flex flex-col justify-center items-center px-4 py-16"
      style={{
        background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 40%, #16213e 70%, #0f3460 100%)',
      }}
    >
      {/* Heading */}
      <div className="w-full max-w-4xl mb-10 px-4">
        <h2
          className="font-extrabold text-3xl md:text-4xl mb-2"
          style={{ color: '#a78bfa' }}
        >
          Explore millions of creators
        </h2>
        <p className="text-gray-400 text-white text-sm md:text-base">
          Whether you're looking for a best creator here you can explore with the creator
        </p>
      </div>

      {/* Carousel stage */}
      <div
        className="relative w-full max-w-4xl"
        style={{ height: '380px' }}
      >
        {creators.map((creator, index) => (
          <CreatorCard
            key={creator.id}
            creator={creator}
            position={getPosition(index)}
            onClick={handleCardClick}
          />
        ))}

        {/* Shadow beneath center card */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0"
          style={{
            width: '200px',
            height: '20px',
            background: 'radial-gradient(ellipse, rgba(100,60,255,0.35) 0%, transparent 75%)',
            zIndex: 5,
          }}
        />
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-4 mt-10">
        {/* Prev */}
        <button
          onClick={() => navigate(-1)}
          className="w-11 h-11 rounded-full border border-gray-600 flex items-center justify-center text-white hover:border-white transition-all duration-200 hover:scale-105 active:scale-95"
          style={{ background: 'rgba(255,255,255,0.05)' }}
          aria-label="Previous"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M11 14L6 9L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Dots */}
        <div className="flex gap-2 items-center">
          {creators.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (!isAnimating) {
                  setIsAnimating(true);
                  setActiveIndex(i);
                  setTimeout(() => setIsAnimating(false), 520);
                }
              }}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === activeIndex ? '28px' : '8px',
                height: '8px',
                background:
                  i === activeIndex
                    ? 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                    : 'rgba(255,255,255,0.25)',
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Next */}
        <button
          onClick={() => navigate(1)}
          className="w-11 h-11 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-105 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
            boxShadow: '0 4px 20px rgba(124,58,237,0.5)',
          }}
          aria-label="Next"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
