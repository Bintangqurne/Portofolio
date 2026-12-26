"use client";

import Image from "next/image";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

// How far each vertical slice sits from its final place, in % of the frame height.
const sliceOffsets = [58, -36, 82, -54, 40];

function Slice({
  index,
  progress,
  src,
  alt,
  sizes,
  priority,
  imageClassName,
}: {
  index: number;
  progress: MotionValue<number>;
  src: string;
  alt: string;
  sizes: string;
  priority: boolean;
  imageClassName: string;
}) {
  const share = 100 / sliceOffsets.length;
  const start = index * 0.07;
  const y = useTransform(progress, [start, start + 0.7], [`${sliceOffsets[index]}%`, "0%"]);
  const right = index === sliceOffsets.length - 1 ? "0%" : `calc(${100 - share * (index + 1)}% - 1px)`;

  return (
    <motion.div
      className="absolute inset-0 will-change-transform"
      style={{ y, clipPath: `inset(0% ${right} 0% ${share * index}%)` }}
    >
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={imageClassName} />
    </motion.div>
  );
}

/** An image cut into vertical slices that slide into place as `progress` goes from 0 to 1. */
export function SliceImage({
  progress,
  src,
  alt,
  sizes,
  priority = false,
  imageClassName = "object-cover",
}: {
  progress: MotionValue<number>;
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  imageClassName?: string;
}) {
  return (
    <>
      {sliceOffsets.map((_, index) => (
        <Slice
          key={index}
          index={index}
          progress={progress}
          src={src}
          alt={index === 0 ? alt : ""}
          sizes={sizes}
          priority={priority}
          imageClassName={imageClassName}
        />
      ))}
    </>
  );
}

/** A soft circle that follows the mouse. Put `maskImage` on the color layer and `handlers` on the frame. */
export function useSpotlight(size = 300) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const open = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 150, damping: 22, mass: 0.5 });
  const y = useSpring(pointerY, { stiffness: 150, damping: 22, mass: 0.5 });
  const radius = useSpring(open, { stiffness: 110, damping: 20, mass: 0.6 });
  const maskImage = useMotionTemplate`radial-gradient(circle ${radius}px at ${x}px ${y}px, #000 45%, transparent 100%)`;

  function place(event: ReactPointerEvent<HTMLElement>, jump: boolean) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const nextX = event.clientX - bounds.left;
    const nextY = event.clientY - bounds.top;
    if (jump || reduceMotion) {
      x.jump(nextX);
      y.jump(nextY);
    }
    pointerX.set(nextX);
    pointerY.set(nextY);
    open.set(size);
  }

  return {
    maskImage,
    handlers: {
      onPointerEnter: (event: ReactPointerEvent<HTMLElement>) => place(event, true),
      onPointerMove: (event: ReactPointerEvent<HTMLElement>) => place(event, false),
      onPointerLeave: () => open.set(0),
    },
  };
}

/** Lets a `Sweep` fill grow from the edge the mouse came in through and leave through the edge it exits. */
export function setSweepEdge(event: ReactPointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  const edge = event.clientY < bounds.top + bounds.height / 2 ? "top" : "bottom";
  event.currentTarget.style.setProperty("--sweep", edge);
}

/** The red fill itself. The parent needs `group/sweep`, `relative` and the `setSweepEdge` handlers. */
export function Sweep({ className = "inset-0" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      style={{ transformOrigin: "var(--sweep, bottom)" }}
      className={`pointer-events-none absolute scale-y-0 bg-[#ff2a2a] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/sweep:scale-y-100 group-focus-visible/sweep:scale-y-100 motion-reduce:transition-none ${className}`}
    />
  );
}
