"use client";

import React, { CSSProperties, useState, useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  TebiLogo,
  Squiggle,
  RoughUnderline,
  Tape,
  Sparkle,
  Doodle,
  PaperClip,
  SpiralBinding,
} from "./primitives";
import { PROFILE } from "./data";
import { useTheme } from "./useTheme";

const NAV_ITEMS = [
  { label: "home", href: "#hero" },
  { label: "about", href: "#about" },
  { label: "work", href: "#work" },
  { label: "stack", href: "#stack" },
  { label: "hire", href: "#contact" },
];

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="ff-mono sb-theme-toggle"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.25 }}
          style={{ display: "inline-block" }}
        >
          {theme === "light" ? "◑" : "○"}
        </motion.span>
      </AnimatePresence>
      <span>{theme === "light" ? "dark" : "light"}</span>
    </button>
  );
}

function V2Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true })
        .fromTo(
          ".sb-mobile-nav",
          { clipPath: "circle(0% at calc(100% - 36px) 36px)", autoAlpha: 0 },
          {
            clipPath: "circle(160% at calc(100% - 36px) 36px)",
            autoAlpha: 1,
            duration: 0.6,
            ease: "power3.inOut",
          },
        )
        .fromTo(
          ".sb-mobile-nav a",
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.07,
            duration: 0.5,
            ease: "back.out(1.7)",
          },
          "-=0.35",
        )
        .fromTo(
          ".sb-mobile-deco",
          { scale: 0, opacity: 0, rotate: -20 },
          {
            scale: 1,
            opacity: 1,
            rotate: 0,
            stagger: 0.08,
            duration: 0.4,
            ease: "back.out(2)",
          },
          "-=0.4",
        );
    },
    { scope: navRef },
  );

  // Lock body scroll while menu is open
  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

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
    <div ref={navRef} className="sb-nav" style={{ position: "relative" }}>
      {/* logo + wordmark */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ display: "flex", alignItems: "center", gap: 16 }}
      >
        <div
          className="anim-logo-glow"
          style={{
            background: "var(--ink)",
            padding: "10px 14px",
            borderRadius: 12,
            boxShadow: "4px 4px 0 var(--accent)",
            transform: "rotate(-3deg)",
          }}
        >
          <TebiLogo size={44} fill="var(--card-bg)" />
        </div>
        <div
          style={{ display: "flex", flexDirection: "column", lineHeight: 0.9 }}
        >
          <p
            className="ff-achiko"
            style={{ fontSize: 32, margin: 0, color: "var(--ink)" }}
          >
            tebi&apos;s
          </p>
          <p
            className="ff-achiko"
            style={{ fontSize: 32, margin: 0, color: "var(--accent)" }}
          >
            scrapbook
          </p>
        </div>
      </motion.div>

      {/* desktop nav links + theme toggle */}
      <nav aria-label="Site navigation" className="sb-nav-links">
        {NAV_ITEMS.map(({ label, href }, i) => (
          <motion.a
            key={label}
            href={href}
            className="ff-achiko"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.05, duration: 0.35 }}
            whileHover={{ y: -2, color: "var(--accent)" }}
            style={{
              fontSize: 24,
              color: i === 0 ? "var(--accent)" : "var(--ink)",
              position: "relative",
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            {label}
            {i === 0 && <RoughUnderline />}
          </motion.a>
        ))}
        <ThemeToggle />
      </nav>

      {/* mobile hamburger */}
      <button
        className="sb-menu-toggle"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={toggle}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* mobile fullscreen overlay */}
      <nav aria-label="Mobile navigation" className="sb-mobile-nav">
        <button
          className="sb-mobile-close"
          aria-label="Close menu"
          onClick={closeMenu}
        >
          ✕
        </button>

        <Sparkle
          size={36}
          color="var(--accent)"
          className="sb-mobile-deco"
          style={{ top: "14%", left: "12%" }}
          delay={0.2}
        />
        <Doodle
          kind="heart"
          size={42}
          color="var(--accent-2)"
          className="sb-mobile-deco"
          style={{ top: "18%", right: "14%", transform: "rotate(-12deg)" }}
        />
        <Doodle
          kind="spiral"
          size={48}
          color="var(--accent)"
          className="sb-mobile-deco"
          style={{ bottom: "14%", left: "10%", transform: "rotate(15deg)" }}
        />
        <Sparkle
          size={28}
          color="#0ae448"
          className="sb-mobile-deco"
          style={{ bottom: "20%", right: "16%" }}
          delay={0.6}
        />

        {NAV_ITEMS.map(({ label, href }, i) => (
          <a
            key={label}
            href={href}
            onClick={closeMenu}
            style={{ color: i === 0 ? "var(--accent)" : "var(--ink)" }}
          >
            {label}
          </a>
        ))}

        <div
          className="sb-mobile-deco"
          style={{
            bottom: 36,
            left: 0,
            right: 0,
            position: "absolute",
            textAlign: "center",
          }}
        >
          <ThemeToggle />
        </div>
      </nav>
    </div>
  );
}

function AnimatedName({
  text,
  color,
  fontSize,
  style,
  delay = 0,
}: {
  text: string;
  color: string;
  fontSize: string;
  style?: CSSProperties;
  delay?: number;
}) {
  return (
    <h1
      className="ff-achiko"
      style={{
        fontSize,
        margin: 0,
        color,
        lineHeight: 0.95,
        letterSpacing: -2,
        perspective: 600,
        ...style,
      }}
    >
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          initial={{ y: 90, opacity: 0, rotateX: -90 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          transition={{
            delay: delay + i * 0.06,
            duration: 0.7,
            ease: [0.2, 0.9, 0.3, 1.2],
          }}
          style={{ display: "inline-block", transformOrigin: "50% 50% -30px" }}
        >
          {c === " " ? " " : c}
        </motion.span>
      ))}
    </h1>
  );
}

function MagneticSayHi() {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    y.set(((e.clientY - r.top) / r.height - 0.5) * 18);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href="#contact"
      className="ff-achiko"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        x: sx,
        y: sy,
        background: "var(--ink)",
        color: "var(--card-bg)",
        padding: "12px 26px 14px",
        borderRadius: 999,
        fontSize: 26,
        textDecoration: "none",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        boxShadow: "4px 4px 0 var(--accent)",
        cursor: "pointer",
      }}
      whileHover={{ boxShadow: "7px 7px 0 var(--accent)" }}
    >
      say hi
      <motion.span
        style={{ display: "inline-block" }}
        animate={{ rotate: [-15, -5, -15] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        →
      </motion.span>
    </motion.a>
  );
}

export default function V2Hero() {
  // tilt for polaroid
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotX = useSpring(useTransform(tiltY, [-1, 1], [8, -8]), {
    stiffness: 120,
    damping: 14,
  });
  const rotY = useSpring(useTransform(tiltX, [-1, 1], [-8, 8]), {
    stiffness: 120,
    damping: 14,
  });

  const handleTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    tiltX.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    tiltY.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section id="hero" className="paper-grain sb-hero">
      <SpiralBinding />
      <V2Nav />

      {/* ambient floaters */}
      <Sparkle
        size={28}
        color="var(--accent)"
        className="hero-deco"
        style={{ top: 180, left: 200 }}
        delay={0}
      />
      <Sparkle
        size={20}
        color="var(--accent-2)"
        className="hero-deco"
        style={{ top: 320, right: 220 }}
        delay={0.7}
      />
      <Sparkle
        size={16}
        color="#0ae448"
        className="hero-deco"
        style={{ top: 600, left: 130 }}
        delay={1.4}
      />
      <Doodle
        kind="spiral"
        size={36}
        color="var(--accent)"
        className="hero-deco"
        style={{ top: 240, left: 580, transform: "rotate(20deg)" }}
      />
      <Doodle
        kind="heart"
        size={32}
        color="var(--accent-2)"
        className="hero-deco"
        style={{ top: 520, right: 360, transform: "rotate(-15deg)" }}
      />

      <div className="hero-grid">
        {/* profile polaroid with tilt */}
        <motion.div
          className="hero-polaroid-wrap"
          onMouseMove={handleTilt}
          onMouseLeave={resetTilt}
          initial={{ opacity: 0, scale: 0.85, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: -4 }}
          transition={{ duration: 0.8, ease: [0.2, 0.9, 0.3, 1.2], delay: 0.1 }}
          style={
            {
              "--rot": "-4deg",
              rotateX: rotX,
              rotateY: rotY,
              transformPerspective: 800,
            } as CSSProperties
          }
        >
          <Tape
            width={120}
            height={32}
            rotate={6}
            style={{ position: "absolute", top: -16, left: 60, zIndex: 3 }}
            animate
          />
          <Tape
            width={100}
            height={28}
            rotate={-8}
            color="rgba(157, 149, 255, 0.6)"
            style={{ position: "absolute", top: -12, right: 50, zIndex: 3 }}
            animate
          />
          <PaperClip
            rotate={-20}
            color="#555"
            style={{ position: "absolute", top: -28, left: -16, zIndex: 4 }}
          />

          <div
            style={{
              background: "var(--photo-bg)",
              padding: "18px 18px 70px",
              boxShadow:
                "0 18px 40px var(--shadow-2), 0 6px 12px var(--shadow-2)",
            }}
          >
            <Image
              src={PROFILE.photo}
              alt={PROFILE.name}
              width={424}
              height={400}
              className="hero-polaroid-img"
              style={{ filter: "saturate(0.9) contrast(1.05)" }}
              priority
            />
            <p
              className="ff-achiko"
              style={{
                fontSize: 30,
                margin: "14px 0 0",
                textAlign: "center",
                color: "var(--ink)",
              }}
            >
              that&apos;s me · 2026
            </p>
          </div>

          <motion.div
            initial={{ scale: 0, rotate: 30 }}
            animate={{ scale: 1, rotate: 15 }}
            transition={{ delay: 0.7, duration: 0.5, ease: "backOut" }}
            style={
              {
                "--rot": "15deg",
                position: "absolute",
                bottom: -20,
                right: -28,
                background: "var(--accent)",
                padding: "8px 14px",
                border: "3px solid var(--ink)",
                boxShadow: "3px 3px 0 var(--ink)",
                zIndex: 5,
              } as CSSProperties
            }
          >
            <p
              className="ff-achiko"
              style={{
                fontSize: 22,
                margin: 0,
                color: "var(--card-bg)",
                lineHeight: 0.9,
              }}
            >
              est. cameroon
            </p>
          </motion.div>
        </motion.div>

        {/* name block */}
        <div style={{ position: "relative" }}>
          <motion.p
            className="ff-achiko"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              fontSize: "var(--fs-hey)",
              margin: 0,
              color: "var(--ink)",
              transform: "rotate(-2deg)",
            }}
          >
            hey there,
          </motion.p>
          <motion.p
            className="ff-achiko"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              fontSize: "var(--fs-hey)",
              margin: "4px 0 -10px",
              color: "var(--ink)",
            }}
          >
            i&apos;m
          </motion.p>
          <span className="flex items-center mb-2">
            <AnimatedName
              text="Tebi"
              color="var(--accent)"
              fontSize="var(--fs-name-tebi)"
              delay={0.2}
            />

            <h1
              className="ff-achiko"
              style={{
                fontSize: "var(--fs-name-njeik)",
               
                color: "var(--ink)",
                lineHeight: 0.95,
                paddingLeft: "clamp(0px, 6vw, 40px)",
                perspective: 600,
              }}
            >
              {"Njeik".split("").map((c, i) => (
                <motion.span
                  key={i}
                  initial={{ y: 90, opacity: 0, rotateX: -90 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  transition={{
                    delay: 0.5 + i * 0.06,
                    duration: 0.7,
                    ease: [0.2, 0.9, 0.3, 1.2],
                  }}
                  style={{
                    display: "inline-block",
                    transformOrigin: "50% 50% -30px",
                  }}
                >
                  {c}
                </motion.span>
              ))}
              <motion.span
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.9, duration: 0.5, ease: "backOut" }}
                style={{
                  fontSize: 60,
                  color: "var(--accent)",
                  display: "inline-block",
                  marginLeft: 12,
                }}
                className="anim-spin-slow"
                aria-hidden="true"
              >
                +
              </motion.span>
            </h1>
          </span>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            style={{
              fontSize: "var(--fs-blurb)",
              color: "var(--ink-soft)",
              maxWidth: 480,
              lineHeight: 1.4,
              margin: "0 0 20px",
              fontFamily: '"Caveat", "Lato", sans-serif',
            }}
          >
            full-stack dev from Cameroon. I build web apps, mobile apps, and ERP
            customizations — and I have an unreasonable amount of fun doing it.
          </motion.p>

          <Squiggle
            d="M4 12 Q 24 -2 48 12 T 92 10"
            style={{
              width: 100,
              height: 20,
              position: "absolute",
              right: -10,
              top: 110,
            }}
            stroke="var(--accent)"
            width={3}
            animate
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.3 }}
            style={{
              display: "flex",
              gap: 16,
              marginTop: 20,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <MagneticSayHi />
            <motion.a
              href="/resume.pdf"
              className="ff-achiko"
              whileHover={{ x: 4 }}
              style={{
                color: "var(--ink)",
                padding: "10px 4px",
                fontSize: 22,
                textDecoration: "underline",
                textDecorationStyle: "wavy",
                textDecorationColor: "var(--accent)",
                textUnderlineOffset: 6,
              }}
            >
              grab my resume.pdf
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* open-to-work badge */}
      <motion.div
        className="anim-bob otw-badge"
        initial={{ scale: 0, rotate: 60 }}
        animate={{ scale: 1, rotate: 12 }}
        transition={{ delay: 1.4, duration: 0.6, ease: "backOut" }}
        style={{ "--rot": "12deg" } as CSSProperties}
        aria-label="Open to work"
      >
        <div
          className="otw-badge-inner"
          style={{
            borderRadius: "50%",
            background: "#0ae448",
            display: "grid",
            placeItems: "center",
            boxShadow: "0 6px 0 var(--ink)",
            border: "3px solid var(--ink)",
            position: "relative",
          }}
        >
          <p
            className="ff-achiko"
            style={{
              fontSize: 26,
              margin: 0,
              textAlign: "center",
              color: "var(--ink-on-card)",
              lineHeight: 0.95,
            }}
          >
            open
            <br />
            to
            <br />
            work!
          </p>
          <span
            className="anim-spin-slow"
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: -8,
              borderRadius: "50%",
              border: "2px dashed var(--ink-on-card)",
            }}
          />
        </div>
      </motion.div>

      {/* hand-drawn arrow */}
      <div
        className="hero-deco"
        style={{ position: "absolute", top: 350, left: 380 }}
      >
        <svg
          viewBox="0 0 200 100"
          style={{ width: 140, height: 80, overflow: "visible" }}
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
          <path
            d="M170 50 L185 62 L172 70"
            stroke="var(--accent-2)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p
          className="ff-achiko"
          style={{
            position: "absolute",
            top: -30,
            left: 30,
            fontSize: 22,
            color: "var(--accent-2)",
            transform: "rotate(-8deg)",
            margin: 0,
          }}
          aria-hidden="true"
        >
          certified human →
        </p>
      </div>
    </section>
  );
}
