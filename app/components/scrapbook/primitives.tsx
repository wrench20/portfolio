'use client';

import React, { CSSProperties } from 'react';

// ── Logo ──────────────────────────────────────────────────────────────────────

export function TebiLogo({
  size = 48,
  fill = 'var(--ink)',
  className = '',
  style = {},
}: {
  size?: number;
  fill?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const w = size;
  const h = size * (19.19 / 27.22);
  return (
    <svg
      width={w}
      height={h}
      viewBox="-10 -1 27.22 19.19"
      className={className}
      style={{ display: 'inline-block', ...style }}
      aria-label="Tebi Njeik"
    >
      <path
        d="M-10-1-5.592 5.452-3.635 2.217-.519 2.297-3.995 8.608-1.957 12.003 3.675 2.337 7.15 2.257 9.067 5.452 12-1-10-1ZM15-1 17.216 2.181 8.947 18.195 5.352 12.003 1.638 18.195-.24 14.999 5.352 5.492 9 11 15-1Z"
        fill={fill}
      />
    </svg>
  );
}

// ── Squiggle ──────────────────────────────────────────────────────────────────

export function Squiggle({
  d = 'M4 10 Q 20 0 36 10 T 70 10',
  stroke = 'var(--ink)',
  width = 2,
  end = true,
  style = {},
  animate = false,
}: {
  d?: string;
  stroke?: string;
  width?: number;
  end?: boolean;
  style?: CSSProperties;
  animate?: boolean;
}) {
  return (
    <svg viewBox="0 0 80 24" style={{ overflow: 'visible', ...style }} fill="none">
      <path
        d={d}
        stroke={stroke}
        strokeWidth={width}
        strokeLinecap="round"
        className={animate ? 'anim-draw' : ''}
      />
      {end && (
        <path
          d="M62 4 L72 10 L62 16"
          stroke={stroke}
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={animate ? 'anim-draw' : ''}
        />
      )}
    </svg>
  );
}

// ── RoughUnderline ────────────────────────────────────────────────────────────

export function RoughUnderline({
  color = 'var(--accent)',
  animate = true,
}: {
  color?: string;
  animate?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 200 14"
      className={animate ? 'anim-scribble' : ''}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: -4,
        width: '100%',
        height: 12,
      }}
      preserveAspectRatio="none"
    >
      <path
        d="M2 8 Q 30 2 60 8 T 120 8 T 180 6 T 198 9"
        stroke={color}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ── Tape ──────────────────────────────────────────────────────────────────────

export function Tape({
  width = 120,
  height = 28,
  rotate = -4,
  color = 'rgba(255, 215, 90, 0.7)',
  style = {},
  animate = false,
}: {
  width?: number;
  height?: number;
  rotate?: number;
  color?: string;
  style?: CSSProperties;
  animate?: boolean;
}) {
  return (
    <div
      className={animate ? 'anim-flutter' : ''}
      style={{
        '--rot': `${rotate}deg`,
        width,
        height,
        background: color,
        transform: `rotate(${rotate}deg)`,
        boxShadow: '0 2px 6px var(--shadow-2)',
        borderLeft: '1px dashed var(--ink-dim)',
        borderRight: '1px dashed var(--ink-dim)',
        ...style,
      } as CSSProperties}
    />
  );
}

// ── Sparkle ───────────────────────────────────────────────────────────────────

const SHAPES = [
  { d: 'M12 2 L22 12 L12 22 L2 12 Z', stroke: false },
  { d: 'M9 2 L15 2 L15 9 L22 9 L22 15 L15 15 L15 22 L9 22 L9 15 L2 15 L2 9 L9 9 Z', stroke: false },
  { d: 'M12 3 L22 21 L2 21 Z', stroke: false },
  { d: 'M12 2 L21 7 L21 17 L12 22 L3 17 L3 7 Z', stroke: false },
  { d: 'M14 2 L5 13 L11 13 L9 22 L19 10 L13 10 L14 2 Z', stroke: false },
  { d: 'M5 19 L19 5 M19 5 L11 5 M19 5 L19 13', stroke: true },
  { d: 'M12 4 A 8 8 0 1 1 11.99 4 Z', stroke: false },
  { d: 'M3 12 L12 3 L21 12 L12 21 Z M8 12 L12 8 L16 12 L12 16 Z', stroke: false, evenodd: true },
  { d: 'M4 12 L20 12 M12 4 L12 20', stroke: true },
];

export function Sparkle({
  size = 18,
  color = 'var(--accent)',
  style = {},
  delay = 0,
}: {
  size?: number;
  color?: string;
  style?: CSSProperties;
  delay?: number;
}) {
  const left = parseInt(String((style as Record<string, unknown>).left ?? '0'), 10) || 0;
  const top = parseInt(String((style as Record<string, unknown>).top ?? '0'), 10) || 0;
  const right = parseInt(String((style as Record<string, unknown>).right ?? '0'), 10) || 0;
  const seed = Math.abs(
    Math.round(
      size * 7 + delay * 31 + left * 3 + top * 5 + right * 2 + (color ? color.length : 0) * 11
    )
  );
  const shape = SHAPES[seed % SHAPES.length];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="anim-twinkle"
      style={{ animationDelay: `${delay}s`, ...style }}
    >
      <path
        d={shape.d}
        fill={shape.stroke ? 'none' : color}
        stroke={shape.stroke ? color : 'none'}
        strokeWidth={shape.stroke ? 2.5 : 0}
        strokeLinecap="round"
        strokeLinejoin="round"
        fillRule={(shape as { evenodd?: boolean }).evenodd ? 'evenodd' : 'nonzero'}
      />
    </svg>
  );
}

// ── Doodle ────────────────────────────────────────────────────────────────────

const DOODLE_PATHS: Record<string, string> = {
  heart: 'M20 32 C 6 22, 6 10, 14 8 C 18 8, 20 12, 20 14 C 20 12, 22 8, 26 8 C 34 10, 34 22, 20 32 Z',
  cloud: 'M10 24 C 6 24, 4 20, 8 18 C 6 12, 14 10, 16 14 C 18 8, 28 10, 28 16 C 34 16, 34 24, 28 24 Z',
  spiral:
    'M20 20 m 0 -2 a 2 2 0 0 1 2 2 a 4 4 0 0 1 -4 4 a 6 6 0 0 1 -6 -6 a 8 8 0 0 1 8 -8 a 10 10 0 0 1 10 10',
};

export function Doodle({
  kind = 'heart',
  size = 40,
  color = 'var(--accent-2)',
  style = {},
}: {
  kind?: 'heart' | 'cloud' | 'spiral';
  size?: number;
  color?: string;
  style?: CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" style={style}>
      <path
        d={DOODLE_PATHS[kind]}
        stroke={color}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="2 3"
      />
    </svg>
  );
}

// ── PaperClip ─────────────────────────────────────────────────────────────────

export function PaperClip({
  rotate = 0,
  color = '#888',
  style = {},
}: {
  rotate?: number;
  color?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      width="44"
      height="80"
      viewBox="0 0 44 80"
      fill="none"
      style={{
        transform: `rotate(${rotate}deg)`,
        filter: 'drop-shadow(0 2px 3px var(--ink-dim))',
        ...style,
      }}
    >
      <path
        d="M22 6 L22 60 a 10 10 0 0 1 -20 0 L 2 18 a 8 8 0 0 1 16 0 L 18 56"
        stroke={color}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ── PostageStamp ──────────────────────────────────────────────────────────────

export function PostageStamp({
  children,
  style = {},
}: {
  children: React.ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        padding: 6,
        background: 'var(--card-bg)',
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, transparent 3px, var(--card-bg) 3.5px) 0 0 / 12px 12px',
          borderRadius: 2,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'relative',
          border: '2px dashed var(--ink-dim)',
          padding: 10,
        }}
      >
        {children}
      </div>
    </div>
  );
}

// ── CoffeeStain ───────────────────────────────────────────────────────────────

export function CoffeeStain({ size = 120, style = {} }: { size?: number; style?: CSSProperties }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className="anim-stain"
      style={style}
    >
      <circle cx="60" cy="60" r="42" stroke="rgba(139, 90, 43, 0.35)" strokeWidth="4" fill="none" />
      <circle
        cx="60"
        cy="60"
        r="38"
        stroke="rgba(139, 90, 43, 0.22)"
        strokeWidth="2"
        fill="none"
        strokeDasharray="3 5"
      />
      <circle cx="68" cy="58" r="36" stroke="rgba(139, 90, 43, 0.18)" strokeWidth="3" fill="none" />
    </svg>
  );
}

// ── SpiralBinding ─────────────────────────────────────────────────────────────

export function SpiralBinding() {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 32,
        gap: 38,
        background: 'var(--binding)',
        borderRight: '1px dashed var(--ink-dim)',
      }}
      aria-hidden="true"
    >
      {Array.from({ length: 30 }).map((_, i) => (
        <span
          key={i}
          style={{
            width: 26,
            height: 26,
            borderRadius: '50%',
            border: '3px solid var(--ink-dim)',
            background: 'var(--card-bg)',
            boxShadow: 'inset 0 -2px 0 var(--shadow-2)',
            flexShrink: 0,
          }}
        />
      ))}
    </div>
  );
}

// ── NowPlaying ────────────────────────────────────────────────────────────────

export function NowPlaying() {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 14px 10px 10px',
        background: 'rgba(0,0,0,0.04)',
        border: '1px solid rgba(0,0,0,0.08)',
        borderRadius: 999,
        fontFamily: 'var(--font-lato), Lato, sans-serif',
        color: 'var(--ink)',
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 999,
          background: '#3b82f6',
          display: 'grid',
          placeItems: 'center',
          position: 'relative',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M9 18V5l12-2v13" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="6" cy="18" r="3" stroke="#fff" strokeWidth="2.4" />
          <circle cx="18" cy="16" r="3" stroke="#fff" strokeWidth="2.4" />
        </svg>
        <span
          className="cursor-pulse"
          style={{
            position: 'absolute',
            inset: -4,
            borderRadius: 999,
            background: '#3b82f6',
            opacity: 0.35,
          }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
        <span
          style={{
            fontSize: 10,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            color: 'var(--ink-muted)',
          }}
        >
          Now playing
        </span>
        <span style={{ fontSize: 13, fontWeight: 700 }}>Burna Boy — Last Last</span>
      </div>
      <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', height: 18, marginLeft: 4 }}>
        {[6, 12, 8, 14, 10].map((h, i) => (
          <span
            key={i}
            style={{ width: 2, height: h, background: '#3b82f6', borderRadius: 1 }}
          />
        ))}
      </div>
    </div>
  );
}
