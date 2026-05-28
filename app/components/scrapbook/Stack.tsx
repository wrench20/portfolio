'use client';

import React, { CSSProperties } from 'react';
import { Squiggle, Tape, Sparkle, SpiralBinding } from './primitives';
import { STACK, KIND_COLOR } from './data';

const ROTATIONS = [-2, 1, -1, 3, -3, 2, -2, 0, 1, -1, 2, -3, 0, 2, -1, 1];

export default function V2Stack() {
  return (
    <section
      id="stack"
      className="paper-grain sb-section"
      style={{ minHeight: 920 }}
    >
      <SpiralBinding />

      <div className="sb-inner">
      <p className="ff-mono" style={{ fontSize: 12, letterSpacing: 3, color: 'var(--ink-faint)', margin: 0 }}>
        ~~ chapter 03 ~~
      </p>
      <h2 className="ff-achiko" style={{ fontSize: 'var(--fs-section-heading)', margin: '8px 0 12px', color: 'var(--ink)' }}>
        my <span style={{ color: 'var(--accent)' }}>toolbox</span>
      </h2>
      <p
        className="ff-achiko"
        style={{
          fontSize: 26,
          color: 'var(--ink-muted)',
          margin: '0 0 60px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        ↳ stuff I reach for daily
        <Squiggle
          d="M0 8 Q 16 -4 36 8 T 72 8"
          style={{ width: 80, height: 16 }}
          stroke="var(--accent)"
          width={2.5}
          animate
        />
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '24px 16px',
          maxWidth: 980,
          alignItems: 'baseline',
        }}
      >
        {STACK.map(([label, kind, slug], i) => {
          const r = ROTATIONS[i % ROTATIONS.length];
          const fontSize = 30 + ((i * 7) % 12);
          return (
            <span
              key={label}
              className="ff-achiko chip-pop"
              style={
                {
                  '--rot': `${r}deg`,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize,
                  color: 'var(--ink)',
                  background: 'var(--card-bg)',
                  padding: '8px 18px 10px 14px',
                  border: '2.5px solid var(--ink)',
                  borderRadius: 14,
                  lineHeight: 0.9,
                  transform: `rotate(${r}deg)`,
                  boxShadow: `3px 3px 0 ${KIND_COLOR[kind]}`,
                  cursor: 'default',
                } as CSSProperties
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://cdn.simpleicons.org/${slug}/0e100f`}
                alt=""
                width={fontSize * 0.85}
                height={fontSize * 0.85}
                style={{ display: 'block', flexShrink: 0 }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
              {label}
            </span>
          );
        })}
      </div>

      </div>

      {/* sticky note */}
      <div
        className="anim-wobble"
        style={
          {
            '--rot': '4deg',
            position: 'absolute',
            right: 80,
            bottom: 140,
            width: 280,
            transform: 'rotate(4deg)',
          } as CSSProperties
        }
      >
        <div
          style={{
            background: '#FEC5FB',
            padding: '20px 22px',
            boxShadow: '0 8px 20px var(--shadow-2)',
            position: 'relative',
          }}
        >
          <Tape width={80} height={22} rotate={-8} color="rgba(255,255,255,0.6)" style={{ position: 'absolute', top: -10, left: 100 }} animate />
          <p className="ff-achiko" style={{ fontSize: 28, margin: 0, color: 'var(--ink-on-card)', lineHeight: 1 }}>
            also learning rust, slowly
          </p>
          <p className="ff-achiko" style={{ fontSize: 20, margin: '10px 0 0', color: 'rgba(0,0,0,0.55)' }}>
            (send help)
          </p>
        </div>
      </div>

      <Sparkle size={18} color="var(--accent)" style={{ position: 'absolute', top: 360, left: 380 }} delay={0.8} />
      <Sparkle size={14} color="#0ae448" style={{ position: 'absolute', top: 480, left: 720 }} delay={1.6} />
    </section>
  );
}
