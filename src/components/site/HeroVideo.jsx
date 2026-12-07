'use client';

import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// The Zyventa film behind the home headline, played at 75% speed so the fast cuts
// feel calmer. Browsers only allow sound after the visitor interacts with the page, so it
// tries to play with sound, falls back to muted, and turns the sound on at the visitor's
// first click, tap or key press. A corner button mutes and unmutes it.
// It stays still for visitors who prefer reduced motion.
export default function HeroVideo({ src, poster, className = 'absolute inset-0 w-full h-full object-cover', rate = 0.75 }) {
  const ref = useRef(null);
  const autoUnmute = useRef(null);
  const userChose = useRef(false); // once the visitor uses the button, their choice wins
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    const setRate = () => { v.defaultPlaybackRate = rate; v.playbackRate = rate; };
    const syncMuted = () => setMuted(v.muted);
    setRate();
    v.addEventListener('loadedmetadata', setRate);
    v.addEventListener('volumechange', syncMuted);

    const events = ['pointerdown', 'keydown', 'touchstart'];
    const stopAuto = () => events.forEach((e) => window.removeEventListener(e, unmute));
    let cancelled = false;
    function unmute() {
      stopAuto();
      if (userChose.current || cancelled) return;
      v.muted = false;
      v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
    }
    autoUnmute.current = stopAuto;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.pause();
    } else {
      v.muted = false;
      v.play().then(syncMuted).catch(() => {
        if (cancelled) return;
        // Sound blocked until the visitor interacts: play muted for now.
        v.muted = true;
        v.play().catch(() => {});
        events.forEach((e) => window.addEventListener(e, unmute, { once: true, passive: true }));
      });
    }

    return () => {
      cancelled = true;
      v.removeEventListener('loadedmetadata', setRate);
      v.removeEventListener('volumechange', syncMuted);
      stopAuto();
    };
  }, [rate]);

  // The button decides sound itself, so the first-interaction unmute is switched off.
  const toggleSound = (e) => {
    e.stopPropagation();
    userChose.current = true;
    autoUnmute.current?.();
    const v = ref.current;
    v.muted = !v.muted;
    if (!v.muted && v.paused) v.play().catch(() => {});
  };

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        poster={poster}
        aria-hidden="true"
        tabIndex={-1}
        className={className}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        onClick={toggleSound}
        aria-label={muted ? 'Turn video sound on' : 'Mute video'}
        aria-pressed={!muted}
        className="absolute z-20 bottom-4 right-4 sm:bottom-6 sm:right-6 w-11 h-11 rounded-full bg-white/85 backdrop-blur text-brand-navy flex items-center justify-center shadow-md hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {muted ? <VolumeX className="w-5 h-5" aria-hidden="true" /> : <Volume2 className="w-5 h-5" aria-hidden="true" />}
      </button>
    </>
  );
}
