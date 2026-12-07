'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// useLayoutEffect warns during server rendering; fall back to useEffect there.
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Scroll-triggered motion. Hidden start states only apply when <html> has
// `motion-ok` or `motion-reduce` (set in layout.js before paint), so content is
// never hidden without JS. Reduced-motion visitors get fades and counters but
// no sliding, growing or parallax (see globals.css).

// The huge top margin counts anything above the viewport as seen, so sections
// skipped by a fast scroll, End key or anchor jump still reveal instead of staying hidden.
function useInView(ref, { once = true, rootMargin = '100000px 0px -10% 0px' } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, once, rootMargin]);
  return inView;
}

// Which way the visitor last scrolled, so content can enter from below when
// scrolling down and from above when scrolling up.
let lastY = 0;
let scrollDirection = 'down';
let dirListening = false;
export function currentScrollDir() {
  if (typeof window !== 'undefined' && !dirListening) {
    dirListening = true;
    lastY = window.scrollY;
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        if (Math.abs(y - lastY) > 2) scrollDirection = y > lastY ? 'down' : 'up';
        lastY = y;
      },
      { passive: true }
    );
  }
  return scrollDirection;
}

// Like useInView, but replays: it turns off again once the element has left the
// screen, so content animates in every time it is scrolled to, down or up.
function useReplayInView(ref) {
  const [state, setState] = useState({ inView: false, dir: 'down' });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setState({ inView: true, dir: 'down' });
      return;
    }
    currentScrollDir();
    const io = new IntersectionObserver(
      ([entry]) => {
        setState(entry.isIntersecting ? { inView: true, dir: currentScrollDir() } : (prev) => ({ ...prev, inView: false }));
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return state;
}

// Fades and lifts its content into view every time it is scrolled to, from below
// when scrolling down and from above when scrolling up. `stagger` animates each
// direct child in turn instead (for grids and lists); `variant="bars"` grows
// .bar children.
export function Reveal({ as: Tag = 'div', stagger = false, variant, className = '', children, ...rest }) {
  const ref = useRef(null);
  const { inView, dir } = useReplayInView(ref);
  const base = variant === 'bars' ? 'reveal-bars' : stagger ? 'reveal-stagger' : 'reveal-up';
  return (
    <Tag ref={ref} className={`${base} ${inView ? 'is-visible' : ''} ${dir === 'up' ? 'rv-from-top' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Counts a number up from zero the first time it scrolls into view.
// `delay` (ms) holds it at zero until that long after the page opened, so a
// counter that is on screen straight away starts after a short pause; one the
// visitor scrolls to later starts as soon as it appears.
export function CountUp({ value, duration = 1400, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const openedAt = useRef(0);
  const target = parseFloat(String(value).replace(/[^\d.]/g, '')) || 0;
  const pad = /^0\d/.test(String(value)) ? String(value).length : 0;
  const prefix = String(value).match(/^[^\d]*/)[0]; // keeps a leading "+" as in "+46"

  const [current, setCurrent] = useState(target);

  // Reset to zero before first paint so on-screen counters don't flash the final value.
  useIsoLayoutEffect(() => {
    openedAt.current = performance.now();
    setCurrent(0);
  }, []);

  useEffect(() => {
    if (!inView) return;
    let frame;
    let start;
    const tick = (now) => {
      if (start === undefined) start = now;
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCurrent(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    const wait = Math.max(0, openedAt.current + delay - performance.now());
    const timer = setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, wait);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [inView, target, duration, delay]);

  const shown = pad ? String(current).padStart(pad, '0') : current;
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}{shown}
    </span>
  );
}

// Moves its content slowly against the scroll for a sense of depth.
export function Parallax({ speed = 0.08, className = '', children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let frame;
    const update = () => {
      frame = null;
      el.style.transform = `translate3d(0, ${window.scrollY * speed}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed]);
  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
