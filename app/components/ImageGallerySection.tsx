"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

type GalleryItem = {
  src: string;
  title: string;
  tag: string;
  location: string;
  link: string;
};

const items: GalleryItem[] = [
  {
    src: "/images/projects/creditGuard.png",
    title: "CreditGuard",
    tag: "Next.js • Feature Models • AI",
    location: "credit.qurne.com",
    link: "https://credit.qurne.com",
  },
  {
    src: "/images/projects/hive.png",
    title: "Hive",
    tag: "AWS Full Stack • Collaboration",
    location: "hive.qurne.com",
    link: "https://hive.qurne.com",
  },
  {
    src: "/images/projects/holybin.png",
    title: "HolyBin",
    tag: "IoT Integration • Firebase",
    location: "holybin.qurne.com",
    link: "https://holybin.qurne.com",
  },
  {
    src: "/images/projects/tox21.png",
    title: "Tox21",
    tag: "Toxicity AI • Predictive Analysis",
    location: "tox21.qurne.com",
    link: "https://tox21.qurne.com",
  },
  {
    src: "/images/projects/technoscape.png",
    title: "TechnoScape",
    tag: "PM & Architect • FE/BE & Rate Limit",
    location: "technoscape.id",
    link: "https://technoscape.id",
  },
  {
    src: "/images/projects/covers/Site-Kits.jpeg",
    title: "Site Kits",
    tag: "Next.js • Rust • Website Templates",
    location: "9 website templates",
    link: "/work/site-kits",
  },
];

const count = items.length;
const step = 360 / count;
// Part of the pinned scroll in which the ring turns from the first project to the last.
const turnStart = 0.24;
const turnEnd = 0.84;

// Scroll progress -> project index. Every project rests at the front for a moment before the next turn.
function frontIndex(progress: number) {
  const raw = Math.min(1, Math.max(0, (progress - turnStart) / (turnEnd - turnStart))) * (count - 1);
  const base = Math.floor(raw);
  const t = Math.min(1, Math.max(0, (raw - base - 0.2) / 0.6));
  return base + t * t * (3 - 2 * t);
}

function wrap(index: number) {
  return ((index % count) + count) % count;
}

function RingCard({
  item,
  index,
  turn,
  active,
  colored,
  near,
  onFocus,
}: {
  item: GalleryItem;
  index: number;
  turn: MotionValue<number>;
  active: boolean;
  colored: boolean;
  near: boolean;
  onFocus: () => void;
}) {
  // Cards darken as they turn away. A shade instead of opacity keeps the ones behind from showing through.
  const shade = useTransform(turn, (value) => {
    const facing = Math.cos(((index - value) * step * Math.PI) / 180);
    return facing > 0 ? 0.74 * (1 - facing) : 0.74 - facing * 0.12;
  });

  return (
    <motion.a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      aria-label={`Open ${item.title}`}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) onFocus();
      }}
      style={{
        transform: `rotateY(${index * step}deg) translateZ(var(--ring)) translateY(${index % 2 ? 9 : -9}%)`,
      }}
      className="pointer-events-none absolute inset-0 block overflow-hidden border border-white/15 bg-[#050609] focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#ff2a2a]"
    >
      <Image
        src={item.src}
        alt=""
        fill
        loading={near ? "eager" : "lazy"}
        draggable={false}
        sizes="(max-width: 767px) 80vw, 42vw"
        className={`object-cover object-left-top transition-[filter] duration-700 ease-out ${
          colored ? "grayscale-0" : "grayscale"
        } ${active ? "[@media(hover:none)]:grayscale-0" : ""}`}
      />
      <motion.span aria-hidden="true" style={{ opacity: shade }} className="absolute inset-0 bg-black" />
    </motion.a>
  );
}

function Manifesto() {
  return (
    <>
      <p className="mx-auto max-w-xl font-mono text-xs uppercase leading-relaxed tracking-wider text-neutral-400 sm:text-sm">
        It’s the place where the work stays honest. An ongoing record of what I build when thought moves faster than structure.
      </p>
      <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF2A2A] sm:text-sm">
        Full-Stack Developer & Software Engineer — Jakarta, ID
      </p>
    </>
  );
}

function StaticGallery() {
  return (
    <section className="w-full bg-black px-6 py-24 text-center text-white sm:px-12">
      <h2 className="mb-8 font-fragment text-[clamp(2rem,6vw,6rem)] font-black uppercase leading-[0.95] tracking-tight">
        It isn’t a portfolio.
      </h2>
      <Manifesto />
      <ul className="mt-16 grid gap-10 text-left sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.title}>
            <a href={item.link} target="_blank" rel="noopener noreferrer" className="block">
              <span className="relative block aspect-[1920/893] overflow-hidden border border-white/15">
                <Image src={item.src} alt="" fill sizes="(max-width: 639px) 100vw, 33vw" className="object-cover" />
              </span>
              <span className="mt-3 block font-fragment text-xs font-semibold uppercase tracking-wider">{item.title}</span>
              <span className="mt-1 block font-fragment text-xs uppercase tracking-wider text-neutral-400">{item.location}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RingGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const dragged = useRef(false);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  // Fetch every card two screens ahead, so none is still empty when the ring arrives.
  const near = useInView(sectionRef, { once: true, margin: "200% 0px 200% 0px" });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const spin = useMotionValue(0);
  const target = useTransform(() => frontIndex(scrollYProgress.get()) + spin.get());
  const turn = useSpring(target, { stiffness: 90, damping: 22, mass: 0.6 });
  const rotateY = useTransform(turn, (value) => -value * step);

  // Every range below runs from 0 to 1, because Motion can hand scroll-linked opacity to the browser,
  // which would otherwise fade back to the resting value after the last stop.
  const ringY = useTransform(scrollYProgress, [0.06, turnStart, turnEnd + 0.02, 0.98], ["95svh", "0svh", "0svh", "-95svh"]);
  const split = useTransform(scrollYProgress, [0.05, 0.22, 0.88, 0.99], [0, 1, 1, 0]);
  const manifestoOpacity = useTransform(scrollYProgress, [0, 0.07, 1], [1, 0, 0]);
  const captionOpacity = useTransform(scrollYProgress, [0, 0.2, 0.25, turnEnd, turnEnd + 0.04, 1], [0, 0, 1, 1, 0, 0]);
  const endOpacity = useTransform(scrollYProgress, [0, 0.94, 0.99, 1], [0, 0, 1, 1]);
  const endEvents = useTransform(endOpacity, (value) => (value > 0.5 ? "auto" : "none"));

  useMotionValueEvent(turn, "change", (value) => setActive(wrap(Math.round(value))));

  function bringToFront(index: number) {
    const progress = scrollYProgress.get();
    const section = sectionRef.current;
    if (section && (progress < turnStart || progress > turnEnd)) {
      const distance = section.offsetHeight - window.innerHeight;
      window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY + distance * (turnStart + 0.01));
      spin.set(index);
      return;
    }
    let move = index - active;
    if (move > count / 2) move -= count;
    if (move < -count / 2) move += count;
    spin.set(Math.round(spin.get()) + move);
  }

  function stopClickAfterDrag(event: MouseEvent) {
    if (!dragged.current) return;
    event.preventDefault();
    event.stopPropagation();
  }

  const current = items[active];

  return (
    <section ref={sectionRef} className="relative h-[480vh] w-full bg-black text-white">
      <div className="sticky top-0 isolate h-[100svh] w-full overflow-hidden [--card:80vw] [--ring:calc(var(--card)*1.06)] md:[--card:min(42vw,86svh)]">
        {/* Ring of projects */}
        <motion.div
          onPointerDown={() => {
            dragged.current = false;
          }}
          onPan={(_, info) => {
            if (Math.abs(info.offset.x) > 6) dragged.current = true;
            spin.set(spin.get() - info.delta.x / (window.innerWidth * (window.innerWidth < 768 ? 0.6 : 0.32)));
          }}
          onPanEnd={() => spin.set(Math.round(spin.get()))}
          onClickCapture={stopClickAfterDrag}
          style={{ y: ringY }}
          className="absolute inset-0 z-10 flex cursor-grab touch-pan-y select-none items-center justify-center [perspective:1500px] active:cursor-grabbing"
        >
          <div className="[transform-style:preserve-3d] [transform:translateZ(calc(var(--ring)*-1))_rotateX(-5deg)]">
            <motion.div
              style={{ rotateY }}
              className="relative aspect-[4/3] w-[var(--card)] [transform-style:preserve-3d] md:aspect-[1920/1100]"
            >
              {items.map((item, index) => (
                <RingCard
                  key={item.title}
                  item={item}
                  index={index}
                  turn={turn}
                  active={index === active}
                  colored={hovered && index === active}
                  near={near}
                  onFocus={() => bringToFront(index)}
                />
              ))}
            </motion.div>
          </div>
          {/* Flat click area over the front card, so clicks never depend on 3D hit testing */}
          <a
            href={current.link}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            draggable={false}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            className="absolute aspect-[4/3] w-[var(--card)] md:aspect-[1920/1100]"
          />
        </motion.div>

        {/* Headline: one line at rest, opens up while the ring passes through */}
        <h2
          aria-label="It isn’t a portfolio."
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center font-fragment text-[11.4vw] font-black uppercase leading-[0.95] tracking-tight mix-blend-difference md:flex-row md:gap-[0.55em] md:text-[4.3vw]"
        >
          <motion.span
            aria-hidden="true"
            style={{ "--split": split } as Record<string, MotionValue<number>>}
            className="block whitespace-nowrap [transform:translateY(calc(var(--split)*-23svh))] md:[transform:translateX(calc(var(--split)*-19.5vw))]"
          >
            It isn’t
          </motion.span>
          <motion.span
            aria-hidden="true"
            style={{ "--split": split } as Record<string, MotionValue<number>>}
            className="block whitespace-nowrap [transform:translateY(calc(var(--split)*23svh))] md:[transform:translateX(calc(var(--split)*19.5vw))]"
          >
            a portfolio.
          </motion.span>
        </h2>

        <motion.div
          style={{ opacity: manifestoOpacity }}
          className="pointer-events-none absolute inset-x-0 top-[calc(50%+15vw)] z-20 px-6 text-center md:top-[calc(50%+5vw)]"
        >
          <Manifesto />
        </motion.div>

        <motion.div
          style={{ opacity: endOpacity, pointerEvents: endEvents }}
          className="absolute inset-x-0 top-[calc(50%+16vw)] z-20 text-center md:top-[calc(50%+5vw)]"
        >
          <Link
            href="/work"
            className="inline-flex items-center gap-2 bg-[#ff2a2a] px-3 py-2 font-figtree text-base font-black uppercase leading-none tracking-[-0.04em] text-black transition-colors duration-300 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            See all work <span aria-hidden="true">→</span>
          </Link>
        </motion.div>

        {/* Caption of the project at the front */}
        <motion.div
          style={{ opacity: captionOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-5 pb-6 font-fragment text-[11px] font-semibold uppercase tracking-wider sm:px-8 sm:pb-8 sm:text-xs"
        >
          <div className="flex gap-1.5" aria-hidden="true">
            {items.map((item, index) => (
              <span key={item.title} className="relative h-[3px] flex-1 bg-white/15">
                <span
                  className={`absolute inset-0 origin-left bg-[#ff2a2a] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                    index === active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-start justify-between gap-6">
            <p>
              <span className="text-[#ff2a2a]">{String(active + 1).padStart(2, "0")}</span>
              <span className="ml-3">{current.title}</span>
              <span className="mt-1 block text-neutral-400 md:ml-3 md:mt-0 md:inline">{current.tag}</span>
            </p>
            <p className="shrink-0 text-right">
              {current.location} <span className="text-[#ff2a2a]">↗</span>
              <span className="mt-1 block text-neutral-400">( Drag to spin )</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function ImageGallerySection() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return mounted && reduceMotion ? <StaticGallery /> : <RingGallery />;
}
