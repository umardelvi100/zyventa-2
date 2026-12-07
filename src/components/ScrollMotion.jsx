'use client';

import { useEffect, useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';
import { currentScrollDir } from '@/components/Motion';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Site-wide scroll motion. Gives every page's content blocks the same entrance as
// the <Reveal> component: they fade and lift in when scrolled to, from below when
// scrolling down and from above when scrolling up, and replay each time.
// Blocks are tagged with data attributes (never classes), so React re-renders
// can't wipe them. See globals.css ([data-rv]).

const SKIP = '.reveal-up, .reveal-stagger, .reveal-bars, .reveal, .sticky, .fixed, [data-rv-skip]';

// A section's blocks: the children of its inner wrapper (one or two wrappers deep).
function blocksOf(section) {
  let box = section;
  for (let i = 0; i < 2; i++) {
    const kids = [...box.children];
    if (kids.length === 1 && kids[0].tagName === 'DIV') box = kids[0];
    else break;
  }
  return [...box.children].filter(
    (el) => !['SCRIPT', 'STYLE'].includes(el.tagName) && !el.matches(SKIP) && !el.querySelector(SKIP)
  );
}

export default function ScrollMotion() {
  const pathname = usePathname();

  useIsoLayoutEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return;
    const firstLoad = !window.__rvBooted;
    window.__rvBooted = true;

    const targets = [];
    main.querySelectorAll('section').forEach((section) => {
      if (section.querySelector('h1') || section.matches(SKIP) || section.closest(SKIP)) return;
      blocksOf(section).forEach((el) => targets.push(el));
    });

    const vh = window.innerHeight;
    const quiet = new WeakSet();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            if (quiet.delete(el)) return;
            const dir = currentScrollDir();
            el.setAttribute('data-rv-dir', dir);
            const sibs = [...el.parentElement.children].filter((c) => c.hasAttribute('data-rv'));
            el.style.setProperty('--rv-d', `${Math.min(sibs.indexOf(el), 5) * 0.07}s`);
            el.setAttribute('data-rv-anim', '');
            el.setAttribute('data-rv-in', '');
          } else {
            el.removeAttribute('data-rv-in');
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    targets.forEach((el) => {
      el.setAttribute('data-rv', '');
      // On a hard load the page is already painted, so what is on screen stays put
      // (no flash); it animates the next time it is scrolled to.
      if (firstLoad) {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) {
          el.setAttribute('data-rv-in', '');
          quiet.add(el);
        }
      }
      io.observe(el);
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
