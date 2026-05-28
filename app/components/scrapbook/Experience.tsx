'use client';

import React, { CSSProperties } from 'react';
import { Tape, Sparkle, Doodle, SpiralBinding } from './primitives';
import { EXPERIENCE } from './data';

const ROTATIONS = [-2, 1.5, -1.5, 2];

export default function V2Experience() {
  return (
    <section
      id="experience"
      className="paper-grain sb-section"
      style={{ minHeight: 1000 }}
    >
      <SpiralBinding />

      <div className="sb-inner">
      <p className="ff-mono" style={{ fontSize: 12, letterSpacing: 3, color: 'var(--ink-faint)', margin: 0 }}>
        ~~ chapter 04 ~~
      </p>
      <h2 className="ff-achiko" style={{ fontSize: 'var(--fs-section-heading)', margin: '8px 0 50px', color: 'var(--ink)' }}>
        a <span style={{ color: 'var(--accent)' }}>timeline</span>, kinda
      </h2>

      <div style={{ position: 'relative', maxWidth: 1000 }}>
        {/* squiggly timeline path — dynamically sized to card count */}
        {(() => {
          const count = EXPERIENCE.length;
          const rowH = 280;
          const totalH = count * rowH + 60;
          const segments = EXPERIENCE.map((_, i) => {
            const y = 80 + i * rowH;
            const x = i % 2 === 0 ? 230 : 760;
            if (i === 0) return `M 30 30 Q 100 ${y - 60} ${x} ${y}`;
            return `T ${x} ${y}`;
          }).join(' ');
          return (
            <svg
              viewBox={`0 0 1000 ${totalH}`}
              preserveAspectRatio="none"
              style={{ position: 'absolute', top: 30, left: 0, width: '100%', height: totalH, zIndex: 0 }}
              fill="none"
              aria-hidden="true"
            >
              <path
                className="anim-march"
                d={segments}
                stroke="var(--accent)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          );
        })()}

        {EXPERIENCE.map((e, i) => {
          const isLeft = i % 2 === 0;
          return (
            <div
              key={e.year}
              style={{
                display: 'flex',
                justifyContent: isLeft ? 'flex-start' : 'flex-end',
                marginBottom: 30,
                position: 'relative',
                zIndex: 1,
              }}
            >
              <div
                className="anim-wobble exp-card"
                style={
                  {
                    '--rot': `${ROTATIONS[i]}deg`,
                    animationDelay: `${i * 0.5}s`,
                    background: 'var(--card-bg)',
                    border: '2px solid var(--ink)',
                    padding: '22px 24px',
                    transform: `rotate(${ROTATIONS[i]}deg)`,
                    boxShadow: '5px 5px 0 var(--accent)',
                    position: 'relative',
                  } as CSSProperties
                }
              >
                <Tape
                  width={90}
                  height={24}
                  rotate={isLeft ? -8 : 8}
                  color="rgba(255, 215, 90, 0.6)"
                  style={{ position: 'absolute', top: -12, [isLeft ? 'right' : 'left']: 40 }}
                  animate
                />
                <p className="ff-mono" style={{ fontSize: 12, letterSpacing: 2, margin: 0, color: 'var(--accent)' }}>
                  {e.year}
                </p>
                <h3
                  className="ff-achiko"
                  style={{ fontSize: 36, margin: '6px 0 2px', color: 'var(--ink)', lineHeight: 1 }}
                >
                  {e.role}
                </h3>
                <p className="ff-achiko" style={{ fontSize: 22, color: 'var(--ink-muted)', margin: '0 0 12px' }}>
                  {e.org}
                </p>
                {e.bullets.map((b, j) => (
                  <p
                    key={j}
                    style={{
                      fontSize: 15,
                      color: 'var(--ink-soft)',
                      margin: '6px 0 0',
                      lineHeight: 1.45,
                      paddingLeft: 18,
                      position: 'relative',
                      fontFamily: '"Caveat", "Lato"',
                    }}
                  >
                    <span style={{ position: 'absolute', left: 0, color: 'var(--accent)' }} aria-hidden="true">
                      ✦
                    </span>
                    {b}
                  </p>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      </div>

      <Doodle kind="cloud" size={32} color="var(--accent)" style={{ position: 'absolute', top: 200, right: 100, transform: 'rotate(15deg)' }} />
      <Sparkle size={22} color="var(--accent-2)" style={{ position: 'absolute', top: 500, left: 90 }} delay={0.9} />
    </section>
  );
}
