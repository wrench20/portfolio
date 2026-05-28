"use client";

import React, { CSSProperties } from "react";
import { Squiggle, Tape, Sparkle, Doodle, SpiralBinding } from "./primitives";

function EventPolaroid({
  caption,
  rot = 0,
  tapeColor = "rgba(255, 215, 90, 0.7)",
  tapeRot = 4,
}: {
  caption: string;
  rot?: number;
  tapeColor?: string;
  tapeRot?: number;
}) {
  return (
    <div
      className="event-polaroid"
      style={
        {
          "--rot": `${rot}deg`,
          position: "relative",
          flexShrink: 0,
          width: 230,
          background: "var(--photo-bg)",
          padding: "14px 14px 14px",
          boxShadow: "0 14px 28px rgba(0,0,0,0.16), 0 4px 10px var(--shadow-2)",
          transform: `rotate(${rot}deg)`,
        } as CSSProperties
      }
    >
      <Tape
        width={90}
        height={22}
        rotate={tapeRot}
        color={tapeColor}
        style={{ position: "absolute", top: -10, left: 60, zIndex: 3 }}
      />
      <div
        className="placeholder-light"
        style={
          {
            width: "100%",
            height: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 11,
            fontFamily: "JetBrains Mono, monospace",
            letterSpacing: 0.5,
            textTransform: "uppercase",
            color: "rgba(0,0,0,0.4)",
          } as CSSProperties
        }
        aria-hidden="true"
      >
        event photo
      </div>
      <p
        className="ff-achiko"
        style={{
          fontSize: 22,
          margin: "12px 0 4px",
          textAlign: "center",
          color: "var(--ink)",
          lineHeight: 1,
        }}
      >
        {caption}
      </p>
    </div>
  );
}

function EventStrip() {
  const photos = [
    {
      caption: "devfest yaoundé · 24",
      rot: -3,
      color: "rgba(255, 215, 90, 0.7)",
      tape: 6,
    },
    {
      caption: "GDG meetup · 24",
      rot: 2,
      color: "rgba(157, 149, 255, 0.6)",
      tape: -8,
    },
    {
      caption: "hackathon douala",
      rot: -2,
      color: "rgba(171, 255, 132, 0.65)",
      tape: 5,
    },
    {
      caption: "startup demo day",
      rot: 3,
      color: "rgba(254, 197, 251, 0.7)",
      tape: -6,
    },
    {
      caption: "jr devs workshop",
      rot: -2,
      color: "rgba(56, 189, 248, 0.55)",
      tape: 8,
    },
    {
      caption: "open-source sprint",
      rot: 2,
      color: "rgba(255, 215, 90, 0.7)",
      tape: -4,
    },
  ];
  const doubled = [...photos, ...photos];

  return (
    <div style={{ position: "relative", marginTop: 60, paddingLeft: 0 }}>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 24,
          marginBottom: 4,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <p
            className="ff-mono"
            style={{
              fontSize: 11,
              letterSpacing: 3,
              color: "var(--ink-faint)",
              margin: 0,
            }}
          >
            ~~ in the wild ~~
          </p>
          <h3
            className="ff-achiko"
            style={{
              fontSize: 56,
              margin: 0,
              color: "var(--ink)",
              lineHeight: 0.9,
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            events &amp; meetups
            <span style={{ color: "var(--accent)" }}>↘</span>
          </h3>
        </div>
        <p
          className="ff-achiko"
          style={{
            fontSize: 20,
            margin: "0 0 6px",
            color: "var(--ink-faint)",
            transform: "rotate(-1deg)",
            maxWidth: 320,
            lineHeight: 1.1,
          }}
        >
          ↳ hover to pause
        </p>
      </div>

      <div className="event-strip-bleed">
        <div className="event-marquee">
          {doubled.map((p, i) => (
            <EventPolaroid
              key={`${p.caption}-${i}`}
              caption={p.caption}
              rot={p.rot}
              tapeColor={p.color}
              tapeRot={p.tape}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function V2About() {
  return (
    <section
      id="about"
      className="paper-grain sb-section"
      style={{ minHeight: 680 }}
    >
      <SpiralBinding />

      <Sparkle
        size={18}
        color="var(--accent)"
        style={{ position: "absolute", top: 80, right: 240 }}
        delay={0.4}
      />
      <Doodle
        kind="cloud"
        size={50}
        color="#9d95ff"
        style={{
          position: "absolute",
          top: 60,
          right: 110,
          transform: "rotate(8deg)",
        }}
      />

      <div className="sb-inner">
        <p
          className="ff-mono"
          style={{
            fontSize: 12,
            letterSpacing: 3,
            color: "var(--ink-faint)",
            margin: 0,
          }}
        >
          ~~ chapter 01 ~~
        </p>
        <h2
          className="ff-achiko"
          style={{
            fontSize: "var(--fs-section-heading)",
            margin: "8px 0 50px",
            color: "var(--ink)",
            position: "relative",
            display: "inline-block",
          }}
        >
          a little about
          <span style={{ color: "var(--accent)" }}> me</span>
          <Squiggle
            d="M0 6 Q 25 -4 50 6 T 100 4 T 150 6"
            stroke="var(--accent)"
            width={3}
            end={false}
            style={{
              position: "absolute",
              bottom: -16,
              left: 0,
              width: 220,
              height: 14,
            }}
            animate
          />
        </h2>

        <div
          className="notebook-lines"
          style={{
            padding: "8px 0 28px",
            maxWidth: 960,
            lineHeight: "46px",
            position: "relative",
          }}
        >
          {[
            "I'm Tebi — 5 years deep into shipping things on the web and on phones.",
            "Equally comfortable in MERN and MEAN, comfy customizing Odoo,",
            "and I sneak motion (GSAP / Framer) into almost everything I ship.",
            "Mobile? React Native. Quick learner. I like clean architecture.",
            " ",
            "Currently: based in Cameroon, working remote, drinking too much coffee.",
          ].map((line, i) => (
            <p
              key={i}
              style={{
                fontSize: 24,
                color: "var(--ink)",
                margin: 0,
                lineHeight: "46px",
                fontFamily: '"Caveat", "Lato", sans-serif',
              }}
            >
              {line}
            </p>
          ))}

          <div
            className="anim-drift"
            style={
              {
                "--rot": "-8deg",
                position: "absolute",
                right: -60,
                top: 30,
                transform: "rotate(-8deg)",
              } as CSSProperties
            }
          >
            <Sparkle size={48} color="var(--accent)" delay={0.6} />
          </div>
        </div>

        {/* language sticky notes */}
        <div className="language-notes">
          {[
            { v: "English", sub: "native", color: "#FEC5FB", rot: -3 },
            { v: "French", sub: "fluent", color: "#abff84", rot: 4 },
            { v: "Pidgin", sub: "casual", color: "#9d95ff", rot: -2 },
          ].map((s, idx) => (
            <div
              key={s.v}
              className="anim-wobble"
              style={
                {
                  "--rot": `${s.rot}deg`,
                  animationDelay: `${idx * 0.4}s`,
                  width: 180,
                  padding: "16px 20px 18px",
                  background: s.color,
                  transform: `rotate(${s.rot}deg)`,
                  boxShadow: "0 8px 20px var(--shadow-2)",
                  position: "relative",
                } as CSSProperties
              }
            >
              <Tape
                width={70}
                height={20}
                rotate={-12}
                color="rgba(255,255,255,0.7)"
                style={{ position: "absolute", top: -8, left: 50 }}
              />
              <p
                className="ff-achiko"
                style={{
                  fontSize: 44,
                  margin: 0,
                  color: "var(--ink-on-card)",
                  lineHeight: 0.95,
                }}
              >
                {s.v}
              </p>
              <p
                className="ff-achiko"
                style={{
                  fontSize: 22,
                  margin: "6px 0 0",
                  color: "rgba(0,0,0,0.6)",
                }}
              >
                {s.sub}
              </p>
            </div>
          ))}
        </div>
      </div>

      <EventStrip />
    </section>
  );
}
