'use client';

import React, { CSSProperties, useState, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  TebiLogo,
  Squiggle,
  RoughUnderline,
  Tape,
  Sparkle,
  Doodle,
  PaperClip,
  SpiralBinding,
} from './primitives';
import { PROFILE } from './data';

const NAV_ITEMS = [
  { label: 'home', href: '#hero' },
  { label: 'about', href: '#about' },
  { label: 'work', href: '#work' },
  { label: 'stack', href: '#stack' },
  { label: 'hire', href: '#contact' },
];

function V2Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true })
        .fromTo(
          '.sb-mobile-nav',
          { clipPath: 'circle(0% at calc(100% - 28px) 20px)', autoAlpha: 0 },
          { clipPath: 'circle(150% at calc(100% - 28px) 20px)', autoAlpha: 1, duration: 0.5, ease: 'power3.inOut' }
        )
        .fromTo(
          '.sb-mobile-nav a',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.06, duration: 0.35, ease: 'back.out(1.7)' },
          '-=0.25'
        );
    },
    { scope: navRef }
  );

  const toggle = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    if (next) tl.current?.play();
    else tl.current?.reverse();
  };

  const closeMenu = () => {
    setMenuOpen(false);
    tl.current?.reverse();
  };

  return (
    <div ref={navRef} className="sb-nav" style={{ position: 'relative' }}>
      {/* logo + wordmark */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div
          className="anim-logo-glow"
          style={{
            background: 'var(--ink)',
            padding: '10px 14px',
            borderRadius: 12,
            boxShadow: '4px 4px 0 var(--accent)',
            transform: 'rotate(-3deg)',
          }}
        >
          <TebiLogo size={44} fill="var(--card-bg)" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.9 }}>
          <p className="ff-achiko" style={{ fontSize: 32, margin: 0, color: 'var(--ink)' }}>
            tebi&apos;s
          </p>
          <p className="ff-achiko" style={{ fontSize: 32, margin: 0, color: 'var(--accent)' }}>
            scrapbook
          </p>
        </div>
      </div>

      {/* desktop nav links */}
      <nav aria-label="Site navigation" className="sb-nav-links">
        {NAV_ITEMS.map(({ label, href }, i) => (
          <a
            key={label}
            href={href}
            className="ff-achiko"
            style={{
              fontSize: 24,
              color: i === 0 ? 'var(--accent)' : 'var(--ink)',
              position: 'relative',
              cursor: 'pointer',
              textDecoration: 'none',
            }}
          >
            {label}
            {i === 0 && <RoughUnderline />}
          </a>
        ))}
      </nav>

      {/* mobile hamburger */}
      <button
        className="sb-menu-toggle"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={toggle}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* mobile dropdown */}
      <nav
        aria-label="Mobile navigation"
        className={`sb-mobile-nav${menuOpen ? ' open' : ''}`}
      >
        {NAV_ITEMS.map(({ label, href }, i) => (
          <a
            key={label}
            href={href}
            onClick={closeMenu}
            style={{ color: i === 0 ? 'var(--accent)' : 'var(--ink)' }}
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}

export default function V2Hero() {
  return (
    <section
      id="hero"
      className="paper-grain sb-hero"
    >
      <SpiralBinding />
      <V2Nav />

      {/* ambient floaters */}
      <Sparkle size={28} color="var(--accent)" className="hero-deco" style={{ top: 180, left: 200 }} delay={0} />
      <Sparkle size={20} color="var(--accent-2)" className="hero-deco" style={{ top: 320, right: 220 }} delay={0.7} />
      <Sparkle size={16} color="#0ae448" className="hero-deco" style={{ top: 600, left: 130 }} delay={1.4} />
      <Doodle kind="spiral" size={36} color="var(--accent)" className="hero-deco" style={{ top: 240, left: 580, transform: 'rotate(20deg)' }} />
      <Doodle kind="heart" size={32} color="var(--accent-2)" className="hero-deco" style={{ top: 520, right: 360, transform: 'rotate(-15deg)' }} />

      <div className="hero-grid">
        {/* profile polaroid */}
        <div
          className="hero-polaroid-wrap anim-wobble"
          style={{ '--rot': '-4deg', transform: 'rotate(-4deg)' } as CSSProperties}
        >
          <Tape width={120} height={32} rotate={6} style={{ position: 'absolute', top: -16, left: 60, zIndex: 3 }} animate />
          <Tape
            width={100}
            height={28}
            rotate={-8}
            color="rgba(157, 149, 255, 0.6)"
            style={{ position: 'absolute', top: -12, right: 50, zIndex: 3 }}
            animate
          />
          <PaperClip rotate={-20} color="#555" style={{ position: 'absolute', top: -28, left: -16, zIndex: 4 }} />

          <div
            style={{
              background: 'var(--photo-bg)',
              padding: '18px 18px 70px',
              boxShadow: '0 18px 40px var(--shadow-2), 0 6px 12px var(--shadow-2)',
            }}
          >
            <Image
              src={PROFILE.photo}
              alt={PROFILE.name}
              width={424}
              height={400}
              className="hero-polaroid-img"
              style={{ filter: 'saturate(0.9) contrast(1.05)' }}
              priority
            />
            <p
              className="ff-achiko"
              style={{ fontSize: 30, margin: '14px 0 0', textAlign: 'center', color: 'var(--ink)' }}
            >
              that&apos;s me · 2026
            </p>
          </div>

          <div
            className="anim-drift"
            style={
              {
                '--rot': '15deg',
                position: 'absolute',
                bottom: -20,
                right: -28,
                transform: 'rotate(15deg)',
                background: 'var(--accent)',
                padding: '8px 14px',
                border: '3px solid var(--ink)',
                boxShadow: '3px 3px 0 var(--ink)',
                zIndex: 5,
              } as CSSProperties
            }
          >
            <p className="ff-achiko" style={{ fontSize: 22, margin: 0, color: 'var(--card-bg)', lineHeight: 0.9 }}>
              est. cameroon
            </p>
          </div>
        </div>

        {/* name block */}
        <div style={{ position: 'relative' }}>
          <p
            className="ff-achiko anim-rise"
            style={{ '--rot': '-2deg', fontSize: 'var(--fs-hey)', margin: 0, color: 'var(--ink)', transform: 'rotate(-2deg)' } as CSSProperties}
          >
            hey hey,
          </p>
          <p
            className="ff-achiko anim-rise"
            style={{ fontSize: 'var(--fs-hey)', margin: '4px 0 -10px', color: 'var(--ink)', animationDelay: '0.1s' }}
          >
            i&apos;m
          </p>
          <h1
            className="ff-achiko anim-rise"
            style={{ fontSize: 'var(--fs-name-tebi)', margin: 0, color: 'var(--accent)', lineHeight: 0.92, letterSpacing: -2, animationDelay: '0.2s' }}
          >
            Tebi
          </h1>
          <h1
            className="ff-achiko anim-rise"
            style={{
              fontSize: 'var(--fs-name-njeik)',
              margin: '-12px 0 24px',
              color: 'var(--ink)',
              lineHeight: 0.95,
              paddingLeft: 'clamp(0px, 6vw, 80px)',
              animationDelay: '0.3s',
            }}
          >
            Njeik{' '}
            <span
              style={{ fontSize: 60, color: 'var(--accent)', display: 'inline-block' }}
              className="anim-spin-slow"
              aria-hidden="true"
            >
              +
            </span>
          </h1>

          <p
            className="anim-rise"
            style={{
              fontSize: 'var(--fs-blurb)',
              color: 'var(--ink-soft)',
              maxWidth: 480,
              lineHeight: 1.4,
              margin: '0 0 20px',
              animationDelay: '0.5s',
              fontFamily: '"Caveat", "Lato", sans-serif',
            }}
          >
            full-stack dev from Cameroon. I build web apps, mobile apps, and ERP customizations — and I have an unreasonable amount of fun doing it.
          </p>

          <Squiggle
            d="M4 12 Q 24 -2 48 12 T 92 10"
            style={{ width: 100, height: 20, position: 'absolute', right: -10, top: 110 }}
            stroke="var(--accent)"
            width={3}
            animate
          />

          <div
            className="anim-rise"
            style={{
              display: 'flex',
              gap: 16,
              marginTop: 20,
              alignItems: 'center',
              flexWrap: 'wrap',
              animationDelay: '0.6s',
            }}
          >
            <a
              href="#contact"
              className="ff-achiko"
              style={{
                background: 'var(--ink)',
                color: 'var(--card-bg)',
                padding: '12px 26px 14px',
                borderRadius: 999,
                fontSize: 26,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                boxShadow: '4px 4px 0 var(--accent)',
                transition: 'transform .2s, box-shadow .2s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translate(-2px,-2px)';
                e.currentTarget.style.boxShadow = '6px 6px 0 var(--accent)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translate(0,0)';
                e.currentTarget.style.boxShadow = '4px 4px 0 var(--accent)';
              }}
            >
              say hi
              <span style={{ display: 'inline-block', transform: 'rotate(-15deg)' }}>→</span>
            </a>
            <a
              href="/resume.pdf"
              className="ff-achiko"
              style={{
                color: 'var(--ink)',
                padding: '10px 4px',
                fontSize: 22,
                textDecoration: 'underline',
                textDecorationStyle: 'wavy',
                textDecorationColor: 'var(--accent)',
                textUnderlineOffset: 6,
              }}
            >
              grab my resume.pdf
            </a>
          </div>
        </div>
      </div>

      {/* open-to-work badge */}
      <div
        className="anim-bob otw-badge"
        style={{ '--rot': '12deg', transform: 'rotate(12deg)' } as CSSProperties}
        aria-label="Open to work"
      >
        <div
          className="otw-badge-inner"
          style={{
            borderRadius: '50%',
            background: '#0ae448',
            display: 'grid',
            placeItems: 'center',
            boxShadow: '0 6px 0 var(--ink)',
            border: '3px solid var(--ink)',
            position: 'relative',
          }}
        >
          <p
            className="ff-achiko"
            style={{ fontSize: 26, margin: 0, textAlign: 'center', color: 'var(--ink-on-card)', lineHeight: 0.95 }}
          >
            open<br />to<br />work!
          </p>
          <span
            className="anim-spin-slow"
            aria-hidden="true"
            style={{ position: 'absolute', inset: -8, borderRadius: '50%', border: '2px dashed var(--ink-on-card)' }}
          />
        </div>
      </div>

      {/* hand-drawn arrow */}
      <div className="hero-deco" style={{ position: 'absolute', top: 350, left: 380 }}>
        <svg
          viewBox="0 0 200 100"
          style={{ width: 140, height: 80, overflow: 'visible' }}
          fill="none"
          aria-hidden="true"
        >
          <path
            className="anim-draw-slow"
            d="M10 50 Q 60 10 120 50 T 180 60"
            stroke="var(--accent-2)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="4 4"
          />
          <path d="M170 50 L185 62 L172 70" stroke="var(--accent-2)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p
          className="ff-achiko"
          style={{ position: 'absolute', top: -30, left: 30, fontSize: 22, color: 'var(--accent-2)', transform: 'rotate(-8deg)', margin: 0 }}
          aria-hidden="true"
        >
          certified human →
        </p>
      </div>
    </section>
  );
}
