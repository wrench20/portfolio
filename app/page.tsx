'use client';

import React, { useEffect, useState } from 'react';
import V2Hero from './components/scrapbook/Hero';
import V2About from './components/scrapbook/About';
import V2Projects from './components/scrapbook/Projects';
import V2Stack from './components/scrapbook/Stack';
import V2Experience from './components/scrapbook/Experience';
import V2Contact from './components/scrapbook/Contact';
import FloatingNowPlaying from './components/scrapbook/NowPlaying';

const ACCENT_OPTIONS_LIGHT = ['#3b82f6', '#cd237f', '#0ae448', '#ff8709', '#9d95ff'];
const ACCENT_OPTIONS_DARK = ['#60a5fa', '#f472b6', '#34d399', '#fb923c', '#a78bfa'];

export default function ScrapbookPortfolio() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [accent, setAccent] = useState('#3b82f6');

  // Read persisted preferences on mount
  useEffect(() => {
    const storedTheme = localStorage.getItem('sb-theme') as 'light' | 'dark' | null;
    const storedAccent = localStorage.getItem('sb-accent');
    if (storedTheme) setTheme(storedTheme);
    if (storedAccent) setAccent(storedAccent);
  }, []);

  // Apply theme + accent to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    root.style.setProperty('--accent', accent);
    localStorage.setItem('sb-theme', theme);
    localStorage.setItem('sb-accent', accent);
  }, [theme, accent]);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    const accentOptions = next === 'dark' ? ACCENT_OPTIONS_DARK : ACCENT_OPTIONS_LIGHT;
    const currentIdx = (theme === 'light' ? ACCENT_OPTIONS_LIGHT : ACCENT_OPTIONS_DARK).indexOf(accent);
    setAccent(currentIdx >= 0 ? accentOptions[currentIdx] : accentOptions[0]);
    setTheme(next);
  };

  return (
    <div
      className="ff-body"
      style={{
        position: 'relative',
        maxWidth: 1280,
        margin: '0 auto',
        boxShadow: '0 0 80px rgba(0,0,0,0.12)',
        background: 'var(--paper-bg)',
      }}
    >
      {/* Theme toggle — fixed top-right, outside max-width container */}
      <button
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        className="ff-mono"
        style={{
          position: 'fixed',
          top: 16,
          right: 16,
          zIndex: 200,
          background: 'var(--card-bg)',
          border: '2px solid var(--ink)',
          color: 'var(--ink)',
          padding: '6px 14px',
          fontSize: 12,
          letterSpacing: 1,
          cursor: 'pointer',
          borderRadius: 4,
          boxShadow: '3px 3px 0 var(--accent)',
        }}
      >
        {theme === 'light' ? '◑ dark' : '○ light'}
      </button>

      <main id="main-content">
        <V2Hero />
        <V2About />
        <V2Projects />
        <V2Stack />
        <V2Experience />
        <V2Contact />
      </main>

      <FloatingNowPlaying />
    </div>
  );
}
