'use client';

import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import V2Hero from './components/scrapbook/Hero';
import V2About from './components/scrapbook/About';
import V2Projects from './components/scrapbook/Projects';
import V2Stack from './components/scrapbook/Stack';
import V2Experience from './components/scrapbook/Experience';
import V2Contact from './components/scrapbook/Contact';
import FloatingNowPlaying from './components/scrapbook/NowPlaying';
import ScrapbookLoader from './components/scrapbook/Loader';

gsap.registerPlugin(ScrollTrigger);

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

  // GSAP scroll reveal animations
  useGSAP(() => {
    // Section headings slide up
    gsap.utils.toArray<HTMLElement>('.sb-section h2').forEach((el) => {
      gsap.from(el, {
        y: 50,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 82%' },
      });
    });

    // Chapter labels
    gsap.utils.toArray<HTMLElement>('.sb-section .ff-mono').forEach((el) => {
      gsap.from(el, {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
      });
    });

    // Experience cards stagger in
    gsap.utils.toArray<HTMLElement>('.exp-card').forEach((el, i) => {
      gsap.from(el, {
        y: 50,
        opacity: 0,
        rotation: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: (i % 2) * 0.1,
        scrollTrigger: { trigger: el, start: 'top 88%' },
      });
    });

    // Project grid items stagger
    const projectItems = gsap.utils.toArray<HTMLElement>('.projects-grid > *');
    if (projectItems.length) {
      gsap.from(projectItems, {
        y: 60,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.projects-grid', start: 'top 80%' },
      });
    }

    // Language sticky notes
    const noteItems = gsap.utils.toArray<HTMLElement>('.language-notes > *');
    if (noteItems.length) {
      gsap.from(noteItems, {
        scale: 0.7,
        opacity: 0,
        duration: 0.5,
        stagger: 0.12,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: '.language-notes', start: 'top 85%' },
      });
    }

    // Stack chips cascade
    const chips = gsap.utils.toArray<HTMLElement>('.chip-pop');
    if (chips.length) {
      gsap.from(chips, {
        scale: 0.6,
        opacity: 0,
        duration: 0.4,
        stagger: 0.03,
        ease: 'back.out(1.5)',
        scrollTrigger: { trigger: chips[0], start: 'top 85%' },
      });
    }

    // Contact cards
    const contactItems = gsap.utils.toArray<HTMLElement>('.contact-grid > *');
    if (contactItems.length) {
      gsap.from(contactItems, {
        y: 40,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-grid', start: 'top 85%' },
      });
    }
  });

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
        background: 'var(--paper-bg)',
      }}
    >
      <ScrapbookLoader />

      {/* Theme toggle — fixed top-right */}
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
