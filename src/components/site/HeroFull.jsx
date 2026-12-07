'use client';

import { useEffect, useState } from 'react';

// Home hero: full-width photos that cross-fade and slowly zoom, under a navy tint with a warm
// orange glow at the bottom. Dots at the bottom center. Still for reduced-motion visitors.
export default function HeroFull({ slides, interval = 4500, children }) {
  const [index, setIndex] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setStill(true);
  }, []);

  useEffect(() => {
    if (still || slides.length < 2) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), interval);
    return () => clearTimeout(t);
  }, [index, still, slides.length, interval]);

  return (
    <div className="relative overflow-hidden bg-[#06124f] h-[78vh] min-h-[520px] max-h-[760px]" aria-roledescription="carousel" aria-label="Zyventa in pictures">
      {slides.map((s, i) => (
        <div
          key={s.src}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.src}
            alt={s.alt}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`w-full h-full object-cover ${s.position || 'object-[70%_center]'} ease-out ${
              still ? '' : 'transition-transform duration-[7000ms]'
            } ${i === index && !still ? 'scale-[1.08]' : 'scale-100'}`}
          />
        </div>
      ))}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(6,18,92,0.77) 0%, rgba(10,36,150,0.50) 45%, rgba(10,36,150,0.10) 75%), linear-gradient(0deg, rgba(242,122,26,0.35) 0%, transparent 35%)',
        }}
      />
      <div
        aria-hidden="true"
        className="hex-drift hidden md:block absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2256%22%20height%3D%2297%22%20viewBox%3D%220%200%2056%2097%22%3E%3Cpath%20d%3D%22M28%200%20L56%2016%20L56%2048%20L28%2064%20L0%2048%20L0%2016Z%20M28%2064%20L28%2097%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-opacity%3D%220.09%22%20stroke-width%3D%221.2%22/%3E%3C/svg%3E\")",
          maskImage: 'linear-gradient(90deg, black 0%, black 14%, transparent 42%)',
          WebkitMaskImage: 'linear-gradient(90deg, black 0%, black 14%, transparent 42%)',
        }}
      />
      <div className="absolute inset-0 flex items-center">{children}</div>
      <p
        key={`cap-${index}`}
        aria-live="polite"
        className="ms-fade absolute z-10 bottom-5 right-4 sm:bottom-6 sm:right-8 hidden sm:block rounded-full bg-white/85 backdrop-blur px-5 py-2.5 text-[15px] font-semibold text-brand-navy shadow-sm"
      >
        {slides[index].caption}
      </p>
      <ul className="absolute z-10 bottom-7 inset-x-0 flex justify-center gap-2.5">
        {slides.map((s, i) => (
          <li key={s.src}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}: ${s.caption}`}
              aria-current={i === index}
              className={`block h-2.5 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-[rgb(var(--c-logo-orange))]' : 'w-2.5 bg-white/50 hover:bg-white/80'}`}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
