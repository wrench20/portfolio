'use client';

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'framer-motion';
import { TebiLogo } from './primitives';

type Phase = 'loading' | 'ready';

export default function ScrapbookLoader() {
  const outerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>('loading');
  const [done, setDone] = useState(false);

  const progress = useRef(0);
  const active = useRef(false); // guards against double-finish
  const quickBgScale = useRef<((v: number) => void) | null>(null);
  const quickContentOpacity = useRef<((v: number) => void) | null>(null);

  // Keep body locked while loader is visible; restore as soon as we call finish()
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useGSAP(() => {
    // Gentle float while loading
    gsap.to(contentRef.current, {
      y: -10,
      duration: 1.4,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
    });

    const minTime = new Promise<void>((r) => setTimeout(r, 1400));
    const pageReady = new Promise<void>((r) => {
      if (document.readyState === 'complete') r();
      else window.addEventListener('load', () => r(), { once: true });
    });

    Promise.all([minTime, pageReady]).then(() => {
      gsap.killTweensOf(contentRef.current);
      gsap.to(contentRef.current, { y: 0, duration: 0.35 });

      quickBgScale.current = gsap.quickTo(bgRef.current, 'scale', {
        duration: 0.55,
        ease: 'power2.out',
      });
      quickContentOpacity.current = gsap.quickTo(contentRef.current, 'opacity', {
        duration: 0.3,
      });

      setPhase('ready');
    });
  }, { scope: outerRef });

  useEffect(() => {
    if (phase !== 'ready') return;
    active.current = true;
    let lastTouchY = 0;

    // ── Defined here so removeAll() can reference them ──
    function onWheel(e: WheelEvent) { e.preventDefault(); advance(e.deltaY); }
    function onTouchStart(e: TouchEvent) { lastTouchY = e.touches[0]?.clientY ?? 0; }
    function onTouchMove(e: TouchEvent) {
      e.preventDefault();
      const y = e.touches[0]?.clientY ?? 0;
      advance((lastTouchY - y) * 2.5);
      lastTouchY = y;
    }
    function onKey(e: KeyboardEvent) {
      if (['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) {
        e.preventDefault();
        advance(100);
      }
    }

    function removeAll() {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKey);
    }

    function finish() {
      if (!active.current) return;
      active.current = false;
      removeAll(); // ← remove listeners IMMEDIATELY, before any async work
      document.body.style.overflow = ''; // restore scroll right away
      gsap.to(outerRef.current, {
        autoAlpha: 0,
        duration: 0.45,
        ease: 'power2.out',
        onComplete: () => setDone(true),
      });
    }

    function advance(delta: number) {
      if (!active.current || delta <= 0) return;
      progress.current = Math.min(1, progress.current + delta / 550);
      const p = progress.current;
      // Background rushes toward viewer (whole-world zoom — GTA6 feel)
      quickBgScale.current?.(1 + p * 0.7);      // 1.0 → 1.7
      // Foreground content fades as the world engulfs it
      quickContentOpacity.current?.(Math.max(0, 1 - p * 2.2));
      if (p >= 1) finish();
    }

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKey);

    return removeAll; // cleanup on unmount / phase change
  }, [phase]);

  if (done) return null;

  return (
    <div
      ref={outerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        overflow: 'hidden',
        cursor: phase === 'ready' ? 'pointer' : 'default',
      }}
    >
      {/* ── The "world" that zooms toward the viewer ── */}
      <div
        ref={bgRef}
        className="paper-grain"
        style={{
          position: 'absolute',
          // start 15% larger than viewport on each side so zoom never shows gaps
          top: '-15%',
          left: '-15%',
          width: '130%',
          height: '130%',
          backgroundColor: 'var(--card-bg)',
          transformOrigin: 'center center',
          willChange: 'transform',
        }}
      />

      {/* ── Foreground — fades as the world zooms ── */}
      <div
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 1,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
        }}
      >
        <div
          style={{
            background: 'var(--ink)',
            padding: '22px 26px',
            borderRadius: 18,
            boxShadow: '6px 6px 0 var(--accent)',
          }}
        >
          <TebiLogo size={84} fill="var(--card-bg)" />
        </div>

        <div style={{ textAlign: 'center' }}>
          <p className="ff-achiko" style={{ fontSize: 38, margin: 0, color: 'var(--ink)', lineHeight: 1 }}>
            tebi&apos;s
          </p>
          <p className="ff-achiko" style={{ fontSize: 38, margin: 0, color: 'var(--accent)', lineHeight: 1 }}>
            scrapbook
          </p>
        </div>

        <AnimatePresence mode="wait">
          {phase === 'loading' && (
            <motion.div
              key="dots"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{ display: 'flex', gap: 10 }}
            >
              {[0, 0.22, 0.44].map((d, i) => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: d }}
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: 'var(--accent)',
                    display: 'block',
                  }}
                />
              ))}
            </motion.div>
          )}

          {phase === 'ready' && (
            <motion.div
              key="prompt"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}
            >
              <p
                className="ff-mono"
                style={{
                  fontSize: 12,
                  letterSpacing: 4,
                  color: 'var(--ink-muted)',
                  margin: 0,
                  textTransform: 'uppercase',
                }}
              >
                scroll to enter
              </p>
              <div className="loader-chevrons" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
