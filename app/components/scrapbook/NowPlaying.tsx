'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tape, NowPlaying } from './primitives';

export default function FloatingNowPlaying() {
  const [open, setOpen] = useState(true);

  return (
    <motion.div
      className="now-playing-widget"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.6, ease: 'backOut' }}
    >
      <AnimatePresence mode="wait">
      {open ? (
        <motion.div
          key="card"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="anim-wobble"
          style={{ '--rot': '-3deg', transform: 'rotate(-3deg)' } as React.CSSProperties}
        >
          <div
            style={{
              background: 'var(--card-bg)',
              padding: 10,
              borderRadius: 4,
              boxShadow: '0 14px 30px var(--shadow-2), 0 4px 10px var(--shadow-2)',
              border: '1px solid var(--ink-dim)',
              position: 'relative',
            }}
          >
            <Tape
              width={60}
              height={18}
              rotate={-10}
              color="rgba(255, 215, 90, 0.75)"
              style={{ position: 'absolute', top: -8, left: 40 }}
            />
            <NowPlaying />
            <button
              onClick={() => setOpen(false)}
              aria-label="Hide now playing"
              style={{
                position: 'absolute',
                top: -10,
                right: -10,
                width: 26,
                height: 26,
                borderRadius: '50%',
                border: '2px solid var(--ink)',
                background: 'var(--card-bg)',
                cursor: 'pointer',
                display: 'grid',
                placeItems: 'center',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 14,
                lineHeight: 1,
                color: 'var(--ink)',
                padding: 0,
              }}
            >
              ×
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.button
          key="btn"
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 90 }}
          transition={{ duration: 0.25 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          aria-label="Show now playing"
          className="anim-breathe"
          style={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: 'var(--accent)',
            border: '3px solid var(--ink)',
            boxShadow: '4px 4px 0 var(--ink)',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            position: 'relative',
            padding: 0,
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M9 18V5l12-2v13" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="6" cy="18" r="3" stroke="#fff" strokeWidth="2.4" />
            <circle cx="18" cy="16" r="3" stroke="#fff" strokeWidth="2.4" />
          </svg>
          <span
            className="cursor-pulse"
            style={{ position: 'absolute', inset: -4, borderRadius: '50%', background: 'var(--accent)', opacity: 0.3 }}
            aria-hidden="true"
          />
        </motion.button>
      )}
      </AnimatePresence>
    </motion.div>
  );
}
