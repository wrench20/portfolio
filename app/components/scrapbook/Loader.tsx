'use client';

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'framer-motion';
import { TebiLogo } from './primitives';

type Phase = 'loading' | 'ready' | 'zooming';

export default function ScrapbookLoader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const setScaleRef = useRef<((v: number) => void) | null>(null);
  const setBlurRef = useRef<((v: number) => void) | null>(null);
  const setContentOpacityRef = useRef<((v: number) => void) | null>(null);

  const [phase, setPhase] = useState<Phase>('loading');
  const phaseRef = useRef<Phase>('loading');
  const [done, setDone] = useState(false);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    if (!done) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [done]);

  useGSAP(
    () => {
      // Idle pulse while loading
      const idle = gsap.to(logoRef.current, {
        scale: 1.05,
        rotation: -4,
        duration: 0.9,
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
        idle.kill();
        gsap.to(logoRef.current, {
          scale: 1,
          rotation: 0,
          duration: 0.45,
          ease: 'power3.out',
          onComplete: () => {
            setScaleRef.current = gsap.quickTo(logoRef.current, 'scale', {
              duration: 0.45,
              ease: 'power2.out',
            });
            setBlurRef.current = gsap.quickTo(logoRef.current, 'filter', {
              duration: 0.3,
            }) as unknown as (v: number) => void;
            setContentOpacityRef.current = gsap.quickTo('.loader-fade', 'opacity', {
              duration: 0.25,
            });
            setPhase('ready');
          },
        });
      });
    },
    { scope: loaderRef }
  );

  // Handle scroll-to-zoom interaction
  useEffect(() => {
    if (phase !== 'ready' && phase !== 'zooming') return;

    let lastTouchY = 0;

    const finish = () => {
      gsap.to(loaderRef.current, {
        autoAlpha: 0,
        duration: 0.35,
        ease: 'power2.out',
        onComplete: () => setDone(true),
      });
    };

    const advance = (delta: number) => {
      if (delta <= 0) return;
      if (phaseRef.current === 'ready') {
        phaseRef.current = 'zooming';
        setPhase('zooming');
      }
      progress.current = Math.min(1, progress.current + delta / 700);
      const p = progress.current;
      const scale = 1 + p * 40;
      setScaleRef.current?.(scale);
      setContentOpacityRef.current?.(Math.max(0, 1 - p * 1.6));
      if (logoRef.current) {
        logoRef.current.style.filter = `blur(${p * 2}px)`;
      }
      if (p >= 1) {
        finish();
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      advance(e.deltaY);
    };
    const onTouchStart = (e: TouchEvent) => {
      lastTouchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const y = e.touches[0]?.clientY ?? 0;
      const delta = lastTouchY - y;
      lastTouchY = y;
      advance(delta * 2);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        advance(80);
      }
    };
    const onClick = () => advance(140);

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: false });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKey);
    const el = loaderRef.current;
    el?.addEventListener('click', onClick);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKey);
      el?.removeEventListener('click', onClick);
    };
  }, [phase]);

  if (done) return null;

  return (
    <div
      ref={loaderRef}
      className="paper-grain"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        backgroundColor: 'var(--card-bg)',
        cursor: phase === 'ready' ? 'pointer' : 'default',
        overflow: 'hidden',
      }}
    >
      <div
        ref={logoRef}
        style={{
          background: 'var(--ink)',
          padding: '22px 26px',
          borderRadius: 18,
          boxShadow: '6px 6px 0 var(--accent)',
          willChange: 'transform, filter',
          transformOrigin: 'center center',
        }}
      >
        <TebiLogo size={84} fill="var(--card-bg)" />
      </div>

      <div className="loader-fade" style={{ textAlign: 'center' }}>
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
            className="loader-fade"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            style={{ display: 'flex', gap: 10, marginTop: 4 }}
          >
            {[0, 0.22, 0.44].map((d, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: d, ease: 'easeInOut' }}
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

        {(phase === 'ready' || phase === 'zooming') && (
          <motion.div
            key="prompt"
            className="loader-fade"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
              marginTop: 6,
            }}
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
  );
}
