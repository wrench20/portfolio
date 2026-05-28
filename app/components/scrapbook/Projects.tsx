'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Tape, Sparkle, PaperClip, SpiralBinding } from './primitives';
import { PROJECTS, type Project } from './data';

const tapeColors = [
  'rgba(255, 215, 90, 0.7)',
  'rgba(157, 149, 255, 0.55)',
  'rgba(171, 255, 132, 0.6)',
  'rgba(254, 197, 251, 0.65)',
];
const rotations = [-2.5, 3, -1.5, 2];

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [6, -6]), { stiffness: 140, damping: 16 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-6, 6]), { stiffness: 140, damping: 16 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      whileHover={{ y: -8, scale: 1.02, zIndex: 5 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      style={{
        ['--rot' as string]: `${rotations[i]}deg`,
        position: 'relative',
        rotateX: rx,
        rotateY: ry,
        rotate: rotations[i],
        transformPerspective: 1000,
        marginTop: i % 2 === 1 ? 40 : 0,
      }}
    >
      <Tape
        width={140}
        height={30}
        rotate={i % 2 === 0 ? 4 : -6}
        color={tapeColors[i]}
        style={{ position: 'absolute', top: -14, left: 30, zIndex: 3 }}
        animate
      />
      {i === 0 && (
        <Tape
          width={80}
          height={24}
          rotate={-10}
          color="rgba(255,255,255,0.5)"
          style={{ position: 'absolute', top: -10, right: 40, zIndex: 3 }}
        />
      )}
      {i === 2 && (
        <PaperClip rotate={15} color="#666" style={{ position: 'absolute', top: -20, right: 20, zIndex: 4 }} />
      )}

      <div
        style={{
          background: 'var(--photo-bg)',
          padding: 18,
          boxShadow: '0 14px 30px var(--shadow-2), 0 4px 8px var(--shadow-2)',
        }}
      >
        <div
          className="placeholder-light"
          style={{
            width: '100%',
            aspectRatio: '4/3',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 11,
            fontFamily: 'JetBrains Mono, monospace',
            letterSpacing: 0.5,
            textTransform: 'uppercase',
            color: 'rgba(0,0,0,0.4)',
          }}
          aria-hidden="true"
        >
          {p.title.toUpperCase()} · SCREENSHOT
        </div>

        <div style={{ padding: '20px 8px 4px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <span className="ff-mono" style={{ fontSize: 13, color: p.accent, fontWeight: 700 }}>
              {p.n}
            </span>
            <h3
              className="ff-achiko"
              style={{ fontSize: 48, margin: 0, lineHeight: 1, color: 'var(--ink)' }}
            >
              {p.title}
            </h3>
          </div>
          <p
            style={{
              fontSize: 15,
              color: 'var(--ink-muted)',
              lineHeight: 1.45,
              margin: '10px 0 16px',
              fontFamily: '"Caveat", "Lato"',
            }}
          >
            {p.blurb}
          </p>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            {p.tech.map((t) => (
              <span
                key={t}
                className="ff-achiko"
                style={{
                  fontSize: 22,
                  color: 'var(--ink)',
                  borderBottom: `3px solid ${p.accent}`,
                  lineHeight: 0.9,
                  paddingBottom: 2,
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <p className="ff-achiko" style={{ fontSize: 22, margin: '20px 0 0', color: 'var(--ink-muted)' }}>
            {p.year} · {p.role} ↗
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function V2Projects() {
  return (
    <section
      id="work"
      className="paper-grain sb-section"
      style={{ minHeight: 1380 }}
    >
      <SpiralBinding />

      <Sparkle size={22} color="var(--accent)" style={{ position: 'absolute', top: 100, right: 180 }} delay={0.2} />
      <Sparkle size={16} color="var(--accent-2)" style={{ position: 'absolute', top: 240, right: 280 }} delay={1.1} />

      <div className="sb-inner">
      <p className="ff-mono" style={{ fontSize: 12, letterSpacing: 3, color: 'var(--ink-faint)', margin: 0 }}>
        ~~ chapter 02 ~~
      </p>
      <h2 className="ff-achiko" style={{ fontSize: 'var(--fs-section-heading)', margin: '8px 0 30px', color: 'var(--ink)' }}>
        things i&apos;ve <span style={{ color: 'var(--accent)' }}>made</span>
      </h2>
      <p className="ff-achiko" style={{ fontSize: 26, color: 'var(--ink-muted)', margin: '0 0 50px' }}>
        ↳ pinned-up like postcards
      </p>

      <div className="projects-grid">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.n} p={p} i={i} />
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: 80, position: 'relative' }}>
        <a
          href="https://github.com/Wrench200"
          target="_blank"
          rel="noopener noreferrer"
          className="ff-achiko"
          style={{
            fontSize: 36,
            color: 'var(--ink-muted)',
            margin: 0,
            transform: 'rotate(-1deg)',
            display: 'inline-block',
            textDecoration: 'none',
          }}
        >
          + a bunch more on my{' '}
          <span
            style={{ color: 'var(--accent)', textDecoration: 'underline', textDecorationStyle: 'wavy' }}
          >
            github
          </span>
        </a>
      </div>
      </div>
    </section>
  );
}
