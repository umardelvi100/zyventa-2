'use client';

import { useEffect, useState } from 'react';

// Home hero background: a slow automatic crossfade between photographs, with a caption and
// dots to jump to a photo. No automatic movement for visitors who prefer reduced motion.
export default function HeroSlides({ slides, interval = 4500, imageClassName = 'absolute inset-0 w-full h-full object-cover' }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused || slides.length < 2) return undefined;
    // A timeout per slide, so a manual choice gets its full time on screen.
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), interval);
    return () => clearTimeout(t);
  }, [index, paused, slides.length, interval]);

  return (
    <div className="absolute inset-0" aria-roledescription="carousel" aria-label="Zyventa in pictures">
      {slides.map((s, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={s.src}
          src={s.src}
          alt={s.alt}
          aria-hidden={i !== index}
          className={`${imageClassName} transition-opacity duration-[1400ms] ease-in-out ${s.position || 'object-[70%_center]'} ${i === index ? 'opacity-100' : 'opacity-0'}`}
          loading={i === 0 ? 'eager' : 'lazy'}
        />
      ))}
      <div className="absolute z-10 bottom-4 right-4 sm:bottom-6 sm:right-8 flex items-center gap-3 rounded-full bg-white/85 backdrop-blur px-[18px] py-3 shadow-sm">
        <span className="hidden sm:block text-[15px] font-semibold text-brand-navy pl-1 pr-1" aria-live="polite">{slides[index].caption}</span>
        <ul className="flex items-center gap-2 pr-1">
          {slides.map((s, i) => (
            <li key={s.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show picture ${i + 1}: ${s.caption}`}
                aria-current={i === index}
                className={`block h-[10px] rounded-full transition-all ${i === index ? 'w-[29px] bg-[rgb(var(--c-logo-orange))]' : 'w-[10px] bg-brand-navy/30 hover:bg-brand-navy/60'}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
