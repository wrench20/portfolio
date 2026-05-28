'use client';

import React from 'react';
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
import { useTheme } from './components/scrapbook/useTheme';

gsap.registerPlugin(ScrollTrigger);

export default function ScrapbookPortfolio() {
  // mount theme hook so persistence/loading + CSS var sync runs on root page
  useTheme();

  useGSAP(() => {
    // Hero polaroid parallax
    const polaroid = document.querySelector('.hero-polaroid-wrap');
    if (polaroid) {
      gsap.to(polaroid, {
        y: -80,
        scrollTrigger: { trigger: '.sb-hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
    }

    // Hero decoratives drift on scroll
    gsap.utils.toArray<HTMLElement>('.hero-deco').forEach((el, i) => {
      gsap.to(el, {
        y: (i % 2 === 0 ? -60 : 40),
        x: (i % 2 === 0 ? 20 : -20),
        rotation: (i % 2 === 0 ? 8 : -8),
        scrollTrigger: { trigger: '.sb-hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
      });
    });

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

    // Chapter labels fade up
    gsap.utils.toArray<HTMLElement>('.sb-section .ff-mono').forEach((el) => {
      gsap.from(el, {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
      });
    });

    // Experience cards
    gsap.utils.toArray<HTMLElement>('.exp-card').forEach((el, i) => {
      gsap.from(el, {
        x: (i % 2 === 0 ? -80 : 80),
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
      });
    });

    // Project grid items
    const projectItems = gsap.utils.toArray<HTMLElement>('.projects-grid > *');
    if (projectItems.length) {
      gsap.from(projectItems, {
        y: 70,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.projects-grid', start: 'top 80%' },
      });
    }

    // Language sticky notes
    const noteItems = gsap.utils.toArray<HTMLElement>('.language-notes > *');
    if (noteItems.length) {
      gsap.from(noteItems, {
        scale: 0.6,
        opacity: 0,
        rotation: -10,
        duration: 0.55,
        stagger: 0.12,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: '.language-notes', start: 'top 85%' },
      });
    }

    // Stack chips
    const chips = gsap.utils.toArray<HTMLElement>('.chip-pop');
    if (chips.length) {
      gsap.from(chips, {
        scale: 0.5,
        opacity: 0,
        duration: 0.4,
        stagger: 0.025,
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

    // Event polaroids fade in
    const events = gsap.utils.toArray<HTMLElement>('.event-polaroid');
    if (events.length) {
      gsap.from(events.slice(0, 6), {
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.event-strip-bleed', start: 'top 90%' },
      });
    }
  });

  return (
    <div
      className="ff-body"
      style={{
        position: 'relative',
        background: 'var(--paper-bg)',
      }}
    >
      <ScrapbookLoader />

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
