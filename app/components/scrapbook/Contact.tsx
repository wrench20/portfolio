'use client';

import React, { CSSProperties } from 'react';
import { TebiLogo, Tape, Sparkle, PostageStamp, SpiralBinding } from './primitives';
import { PROFILE } from './data';

function Footer() {
  const scrollTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div style={{ position: 'relative', marginTop: 120, paddingTop: 36, paddingBottom: 16 }}>
      {/* perforation row */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: -40,
          right: -40,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          color: 'var(--ink-faint)',
        }}
        aria-hidden="true"
      >
        <span className="ff-mono" style={{ fontSize: 18, transform: 'rotate(-12deg)', display: 'inline-block' }}>
          ✂
        </span>
        <span style={{ flex: 1, borderTop: '2px dashed var(--ink-dim)' }} />
        <span className="ff-mono" style={{ fontSize: 11, letterSpacing: 3, color: 'var(--ink-faint)' }}>
          TEAR HERE
        </span>
        <span style={{ flex: 1, borderTop: '2px dashed var(--ink-dim)' }} />
        <span
          className="ff-mono"
          style={{ fontSize: 18, transform: 'rotate(12deg) scaleX(-1)', display: 'inline-block' }}
        >
          ✂
        </span>
      </div>

      {/* fin. */}
      <div style={{ textAlign: 'center', marginTop: 50, position: 'relative' }}>
        <p className="ff-mono" style={{ fontSize: 11, letterSpacing: 5, color: 'var(--ink-faint)', margin: 0 }}>
          ~ ~ ~ THE END ~ ~ ~
        </p>
        <h2
          className="ff-achiko"
          style={{
            fontSize: 140,
            margin: '4px 0 0',
            color: 'var(--ink)',
            lineHeight: 0.85,
            letterSpacing: -2,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 30,
          }}
        >
          <span className="anim-spin-slow" style={{ color: 'var(--accent)', fontSize: 64 }} aria-hidden="true">
            +
          </span>
          fin.
          <span
            className="anim-spin-slow"
            style={{ color: 'var(--accent)', fontSize: 64, animationDirection: 'reverse' }}
            aria-hidden="true"
          >
            +
          </span>
        </h2>
      </div>

      {/* signature + wax seal */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: 60,
          marginTop: 50,
          alignItems: 'center',
        }}
      >
        <div style={{ position: 'relative' }}>
          <p className="ff-mono" style={{ fontSize: 11, letterSpacing: 2, color: 'var(--ink-faint)', margin: 0 }}>
            SIGNED,
          </p>
          <p
            className="ff-achiko"
            style={{
              fontSize: 88,
              margin: '0 0 -4px',
              color: 'var(--accent)',
              lineHeight: 0.9,
              transform: 'rotate(-3deg)',
              display: 'inline-block',
              letterSpacing: -1,
            }}
          >
            Tebi <span style={{ color: 'var(--ink)' }}>N.</span>
          </p>
          <svg
            viewBox="0 0 320 24"
            style={{ display: 'block', width: 360, height: 28, marginTop: -4, marginLeft: 10 }}
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M4 14 Q 40 4 80 12 T 160 10 T 240 14 T 316 8"
              stroke="var(--ink)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          <p className="ff-achiko" style={{ fontSize: 22, margin: '10px 0 0', color: 'var(--ink-muted)' }}>
            written from yaoundé · over too much coffee
          </p>
        </div>

        {/* wax seal */}
        <div
          className="anim-drift"
          style={
            {
              '--rot': '8deg',
              justifySelf: 'end',
              transform: 'rotate(8deg)',
            } as CSSProperties
          }
          aria-hidden="true"
        >
          <div style={{ position: 'relative', width: 150, height: 150 }}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                background: 'var(--accent-2)',
                display: 'grid',
                placeItems: 'center',
                boxShadow: '0 8px 20px var(--shadow-3)',
              }}
            >
              <div style={{ position: 'absolute', inset: 8, borderRadius: '50%', border: '2px dashed rgba(255,255,255,0.45)' }} />
              <div style={{ textAlign: 'center', color: '#fff' }}>
                <p className="ff-achiko" style={{ fontSize: 56, margin: 0, lineHeight: 0.85, letterSpacing: -2 }}>
                  TN
                </p>
                <p className="ff-mono" style={{ fontSize: 9, letterSpacing: 3, margin: '4px 0 0' }}>
                  MMXXVI
                </p>
              </div>
            </div>
            <span
              style={{
                position: 'absolute',
                bottom: -10,
                right: 30,
                width: 24,
                height: 28,
                background: 'var(--accent-2)',
                borderRadius: '50% 50% 50% 50% / 30% 30% 70% 70%',
                transform: 'rotate(8deg)',
                boxShadow: '0 4px 8px var(--shadow-2)',
              }}
            />
          </div>
        </div>
      </div>

      {/* bottom meta strip */}
      <div
        style={{
          marginTop: 80,
          paddingTop: 18,
          borderTop: '1px solid var(--ink-dim)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <p className="ff-mono" style={{ fontSize: 10, letterSpacing: 3, color: 'var(--ink-faint)', margin: 0 }}>
          PAGE 06 / 06 · TEBI NJEIK · HANDMADE IN CAMEROON · MMXXVI
        </p>
        <button
          onClick={scrollTop}
          className="ff-achiko"
          style={{
            background: 'transparent',
            border: 'none',
            padding: 0,
            fontSize: 24,
            color: 'var(--ink)',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            transform: 'rotate(-1.5deg)',
            textDecoration: 'underline',
            textDecorationStyle: 'wavy',
            textDecorationColor: 'var(--accent)',
            textUnderlineOffset: 6,
          }}
        >
          flip back to the front{' '}
          <span style={{ display: 'inline-block', transform: 'rotate(-90deg)' }}>↗</span>
        </button>
      </div>
    </div>
  );
}

const contactLinks = [
  { k: 'email', v: PROFILE.email, href: `mailto:${PROFILE.email}`, rot: -2, color: '#abff84' },
  { k: 'github', v: `@${PROFILE.github}`, href: `https://github.com/${PROFILE.github}`, rot: 2, color: '#9d95ff' },
  { k: 'linkedin', v: `in/${PROFILE.linkedin}`, href: `https://linkedin.com/in/${PROFILE.linkedin}`, rot: -1.5, color: '#FEC5FB' },
  { k: 'instagram', v: `@${PROFILE.ig}`, href: `https://instagram.com/${PROFILE.ig}`, rot: 1.5, color: 'rgba(255, 215, 90, 0.8)' },
];

export default function V2Contact() {
  return (
    <section
      id="contact"
      className="paper-grain"
      style={{ position: 'relative', padding: '100px 100px 60px 160px', overflow: 'hidden' }}
    >
      <SpiralBinding />

      <p className="ff-mono" style={{ fontSize: 12, letterSpacing: 3, color: 'var(--ink-faint)', margin: 0 }}>
        ~~ last page ~~
      </p>
      <h2
        className="ff-achiko"
        style={{ fontSize: 200, margin: '8px 0 24px', color: 'var(--ink)', lineHeight: 0.92 }}
      >
        say <span style={{ color: 'var(--accent)' }}>hi!</span>
      </h2>
      <p
        style={{
          fontSize: 22,
          color: 'var(--ink-soft)',
          maxWidth: 620,
          margin: '0 0 50px',
          fontFamily: '"Caveat", "Lato"',
          lineHeight: 1.4,
        }}
      >
        I&apos;m always down for a chat about a new project, freelance work, or just nerdy code stuff. Slide into any of these:
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 380px)',
          gap: '24px 32px',
          maxWidth: 900,
        }}
      >
        {contactLinks.map((c, idx) => (
          <a
            key={c.k}
            href={c.href}
            target={c.k !== 'email' ? '_blank' : undefined}
            rel={c.k !== 'email' ? 'noopener noreferrer' : undefined}
            className="card-lift"
            style={
              {
                '--rot': `${c.rot}deg`,
                animationDelay: `${idx * 0.3}s`,
                background: 'var(--card-bg)',
                border: '2px solid var(--ink)',
                padding: '18px 22px',
                transform: `rotate(${c.rot}deg)`,
                boxShadow: `4px 4px 0 ${c.color}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
                textDecoration: 'none',
              } as CSSProperties
            }
          >
            <div>
              <p className="ff-mono" style={{ fontSize: 11, letterSpacing: 2, margin: 0, color: 'var(--ink-faint)' }}>
                {c.k.toUpperCase()}
              </p>
              <p className="ff-achiko" style={{ fontSize: 30, margin: '2px 0 0', color: 'var(--ink)' }}>
                {c.v}
              </p>
            </div>
            <span className="ff-achiko" style={{ fontSize: 36, color: 'var(--accent)' }} aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>

      {/* postage stamp */}
      <div
        className="anim-wobble"
        style={
          {
            '--rot': '6deg',
            position: 'absolute',
            top: 140,
            right: 100,
            transform: 'rotate(6deg)',
          } as CSSProperties
        }
        aria-hidden="true"
      >
        <PostageStamp>
          <div
            style={{
              width: 90,
              height: 100,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              background: 'var(--accent)',
              padding: 8,
            }}
          >
            <TebiLogo size={42} fill="var(--card-bg)" />
            <p className="ff-mono" style={{ fontSize: 8, letterSpacing: 1.5, margin: 0, color: 'var(--card-bg)' }}>
              CAMEROON · 26
            </p>
          </div>
        </PostageStamp>
      </div>

      <Sparkle size={20} color="var(--accent)" style={{ position: 'absolute', top: 320, right: 280 }} delay={0.5} />
      <Sparkle size={16} color="var(--accent-2)" style={{ position: 'absolute', top: 480, right: 60 }} delay={1.2} />

      <Footer />
    </section>
  );
}
