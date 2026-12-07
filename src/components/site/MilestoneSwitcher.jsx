'use client';

import { useEffect, useRef, useState } from 'react';

// Our story milestones: a row of years above a progress bar. The selected year's card and text
// crossfade in; the years advance on their own every couple of seconds until someone picks one.
const CARD_BG = ['#0A2496', '#1638AE', '#2A54C4', '#3E6AD6', 'rgb(var(--c-logo-orange))'];
const AUTOPLAY_MS = 2500;

export default function MilestoneSwitcher({ milestones }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const hovering = useRef(false);
  const count = milestones.length;

  useEffect(() => {
    if (!auto) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => {
      if (!hovering.current) setActive((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [auto, count]);

  const pick = (i) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <div
      className="mt-12"
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
    >
      <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="min-w-[560px]">
          <div role="tablist" aria-label="Milestones by year" className="grid" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
            {milestones.map((x, i) => {
              const on = i === active;
              const warm = i >= count - 2;
              return (
                <button
                  key={x.year}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => pick(i)}
                  className={`text-left pb-4 font-display text-2xl sm:text-[2rem] leading-none transition-all duration-300 ease-out ${x.goal ? 'italic' : ''} ${
                    on ? (warm ? 'text-[#E06A00] -translate-y-1' : 'text-brand-navy -translate-y-1') : 'text-[#9AA3C7] hover:text-brand-navy/70'
                  }`}
                >
                  {x.year}
                </button>
              );
            })}
          </div>
          <div className="relative h-1 rounded-full bg-[#DCE2F2]">
            <div
              className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-500 ease-[cubic-bezier(.4,0,.2,1)]"
              style={{ width: `${((active + 0.5) / count) * 100}%`, background: 'linear-gradient(90deg,#0A2496,#3E6AD6 70%,rgb(var(--c-logo-orange)))' }}
            />
          </div>
        </div>
      </div>

      {/* Every milestone sits in the same cell and crossfades, so nothing blinks out before the next one arrives. */}
      <div role="tabpanel" className="mt-10 grid">
        {milestones.map((x, i) => {
          const on = i === active;
          const goal = Boolean(x.goal);
          return (
            <div
              key={x.year}
              aria-hidden={!on}
              className={`col-start-1 row-start-1 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center lg:min-h-[340px] transition-[opacity,transform] duration-500 ease-[cubic-bezier(.4,0,.2,1)] ${
                on ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
              }`}
            >
              <div className="lg:col-span-5">
                <div
                  className={`relative h-[220px] sm:h-[300px] rounded-[1.75rem] overflow-hidden flex items-end p-7 sm:p-8 ${
                    goal ? 'border-2 border-dashed border-[#E06A00]/70' : ''
                  }`}
                  style={
                    goal
                      ? { backgroundColor: '#FFF7EF', backgroundImage: 'repeating-linear-gradient(135deg, rgba(252,116,0,0.10) 0 2px, transparent 2px 16px)' }
                      : { background: CARD_BG[i] }
                  }
                >
                  {x.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={x.image}
                      alt=""
                      aria-hidden="true"
                      className={`absolute inset-0 w-full h-full object-cover ${goal ? 'opacity-[0.32]' : 'opacity-[0.38] mix-blend-luminosity'}`}
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`absolute right-5 top-4 font-display text-[6rem] sm:text-[8rem] leading-none ${goal ? 'text-[#E06A00]/15' : 'text-white/15'}`}
                  >
                    {x.year}
                  </span>
                  <div className="relative">
                    {goal && <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C25A00]">Vision</p>}
                    <p className={`font-display text-4xl sm:text-5xl leading-none ${goal ? 'mt-2 text-[#C25A00]' : '!text-white'}`}>{x.year}</p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7">
                <h3 className="font-display text-3xl sm:text-4xl leading-tight text-brand-navy">{x.title}</h3>
                {x.text && <p className="mt-3 text-lg text-ink-80 leading-relaxed">{x.text}</p>}
                {x.points && (
                  <ul className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
                    {x.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-base text-ink-80">
                        <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-[#E06A00]" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
