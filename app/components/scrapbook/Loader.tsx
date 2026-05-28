'use client';

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { TebiLogo } from './primitives';

export default function ScrapbookLoader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [done]);

  useGSAP(
    () => {
      // Idle pulse while loading
      gsap.to(logoWrapRef.current, {
        scale: 1.06,
        rotation: -5,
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
        gsap.killTweensOf(logoWrapRef.current);

        gsap
          .timeline()
          .to(logoWrapRef.current, {
            scale: 22,
            rotation: 0,
            duration: 0.6,
            ease: 'power2.in',
          })
          .to(
            loaderRef.current,
            { autoAlpha: 0, duration: 0.25 },
            '-=0.15'
          )
          .call(() => setDone(true));
      });
    },
    { scope: loaderRef }
  );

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
        gap: 24,
        backgroundColor: 'var(--card-bg)',
      }}
    >
      {/* Logo card — this is the object that zooms to fill screen */}
      <div
        ref={logoWrapRef}
        style={{
          background: 'var(--ink)',
          padding: '20px 24px',
          borderRadius: 16,
          boxShadow: '6px 6px 0 var(--accent)',
        }}
      >
        <TebiLogo size={72} fill="var(--card-bg)" />
      </div>

      <div style={{ textAlign: 'center' }}>
        <p className="ff-achiko" style={{ fontSize: 34, margin: 0, color: 'var(--ink)' }}>
          tebi&apos;s
        </p>
        <p className="ff-achiko" style={{ fontSize: 34, margin: 0, color: 'var(--accent)' }}>
          scrapbook
        </p>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
        {[0, 0.22, 0.44].map((delay, i) => (
          <span
            key={i}
            className="anim-breathe"
            style={{
              animationDelay: `${delay}s`,
              width: 9,
              height: 9,
              borderRadius: '50%',
              background: 'var(--accent)',
              display: 'block',
            }}
          />
        ))}
      </div>
    </div>
  );
}
