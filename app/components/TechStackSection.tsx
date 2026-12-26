"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sweep, setSweepEdge } from "./ScrollEffects";
import { techLogos } from "./techLogos";

const stackItems = [
  {
    name: "Next.js 16",
    category: "Frontend framework",
    desc: "App Router, SSR, Server Actions & React Server Components",
    project: "Credit Guard",
    slug: "credit-guard",
  },
  {
    name: "React & Tailwind",
    category: "UI & design system",
    desc: "Component Architecture, Framer Motion & Responsive Layouts",
    project: "Site Kits",
    slug: "site-kits",
  },
  {
    name: "Python & AI / ML",
    category: "Predictive analytics",
    desc: "Feature Models, Toxicity Prediction (Tox21) & Credit Scoring",
    project: "Tox21",
    slug: "tox21",
  },
  {
    name: "AWS Serverless",
    category: "Cloud architecture",
    desc: "Lambda, S3, CloudFront & Scalable Cloud Backend",
    project: "Hive",
    slug: "hive",
  },
  {
    name: "Firebase & IoT",
    category: "Realtime DB & hardware",
    desc: "Realtime Database, Sensor Sync & Task Control",
    project: "HolyBin",
    slug: "holy-bin",
  },
  {
    name: "System Architecture",
    category: "Engineering & optimization",
    desc: "Backend Rate Limiting, API Security & Microservices",
    project: "Technoscape",
    slug: "technoscape",
  },
];

// Repeated once so the marquee loops without a seam.
const marqueeLogos = [...techLogos, ...techLogos];

const titleClass =
  "font-figtree font-black uppercase leading-[0.78] tracking-[-0.085em] whitespace-nowrap";

export default function TechStackSection() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  // The pictures inside the title are only fetched once a mouse reaches the list.
  const [withPictures, setWithPictures] = useState(false);

  return (
    <section className="w-full select-none overflow-hidden border-t border-black/10 bg-white pb-10 pt-20 font-figtree text-black shadow-[0_-25px_60px_rgba(0,0,0,0.5)] sm:pt-24 lg:pb-12 lg:pt-20">
      {/* ══ GIANT HEADER TITLE ("TECH STACK") ══ */}
      <div className="w-full space-y-2 overflow-hidden px-6 sm:px-12 lg:px-16">
        <div className="flex items-center gap-3 pb-1">
          <div className="h-3 w-3 bg-black" />
          <span className="font-fragment text-xs font-semibold uppercase tracking-widest text-black sm:text-sm">
            ENGINEERING & CAPABILITIES — 2026
          </span>
        </div>

        <div className="relative w-max" style={{ fontSize: "clamp(56px, 15.5vw, 300px)" }}>
          <h2 className={`${titleClass} pr-[0.09em] text-black`}>TECH STACK</h2>
          {/* The letters show the project that belongs to the hovered row */}
          {withPictures
            ? stackItems.map((item, index) => (
                <span
                  key={item.slug}
                  aria-hidden="true"
                  style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,.42), rgba(0,0,0,.42)), url(/images/stack/${item.slug}.webp)`,
                  }}
                  className={`${titleClass} absolute inset-0 bg-white bg-cover bg-center bg-clip-text text-transparent transition-opacity duration-500 ${
                    active === index ? "opacity-100" : "opacity-0"
                  }`}
                >
                  TECH STACK
                </span>
              ))
            : null}
        </div>
      </div>

      {/* ══ MARQUEE ══ */}
      <div className="mt-8 w-full overflow-hidden border-y border-black/10 bg-[#f8f9fa] py-4 lg:mt-7">
        <motion.div
          className="flex w-max items-center gap-4 pr-4 sm:gap-6 sm:pr-6"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
        >
          {marqueeLogos.map((item, index) => (
            <div
              key={item.name + index}
              aria-hidden={index >= techLogos.length}
              className="group flex shrink-0 items-center gap-3 border border-black/15 bg-white px-5 py-2.5 transition-colors duration-300 hover:bg-black hover:text-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-[#ff2a2a] transition-all duration-300 group-hover:scale-110 group-hover:fill-[var(--tech-logo-color)]"
                style={{ "--tech-logo-color": item.color === "#000000" ? "#ffffff" : item.color } as CSSProperties}
              >
                <path d={item.path} />
              </svg>
              <span className="text-sm font-black uppercase tracking-tight sm:text-base">{item.name}</span>
              <span className="font-mono text-[10px] uppercase text-neutral-500 group-hover:text-neutral-300">
                [{item.category}]
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ══ CAPABILITIES ══ */}
      <ul
        className="mt-8 border-b border-black/15 lg:mt-7"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setWithPictures(true);
        }}
        onPointerLeave={() => setActive(null)}
      >
        {stackItems.map((item, index) => (
          <li key={item.slug}>
            <Link
              href={`/work/${item.slug}`}
              onPointerEnter={(event) => {
                setSweepEdge(event);
                if (event.pointerType === "mouse") setActive(index);
              }}
              onPointerLeave={setSweepEdge}
              className="group/sweep relative grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2 border-t border-black/15 px-6 py-5 focus-visible:outline-none sm:px-12 lg:grid-cols-[4rem_minmax(0,1.25fr)_minmax(0,1fr)_9.5rem] lg:gap-x-8 lg:px-16 lg:py-3.5"
            >
              <Sweep />
              <span className="relative font-mono text-xs text-neutral-500 transition-colors group-hover/sweep:text-black group-focus-visible/sweep:text-black">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="relative text-[clamp(26px,3vw,54px)] font-black uppercase leading-[0.95] tracking-[-0.055em] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/sweep:translate-x-3">
                {item.name}
              </span>
              <span className="relative col-start-2 lg:col-start-auto">
                <span className="block font-fragment text-[10px] uppercase tracking-widest text-neutral-500 transition-colors group-hover/sweep:text-black group-focus-visible/sweep:text-black">
                  {item.category}
                </span>
                <span className="mt-1 block text-sm leading-snug text-neutral-700 transition-colors group-hover/sweep:text-black group-focus-visible/sweep:text-black">
                  {item.desc}
                </span>
              </span>
              <span className="relative col-start-2 whitespace-nowrap font-mono text-xs uppercase lg:col-start-auto lg:text-right">
                {item.project}{" "}
                <span aria-hidden="true" className="inline-block text-[#ff2a2a] transition-all duration-300 group-hover/sweep:translate-x-1 group-hover/sweep:text-black group-focus-visible/sweep:text-black">
                  →
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
