"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

type From = "up" | "left" | "right" | "scale" | "fade";

type RevealProps = {
  children: React.ReactNode;
  from?: From;
  /** Travel distance in px for up/left/right. */
  distance?: number;
  className?: string;
};

/**
 * Scroll-linked reveal: progress runs from the element's top entering the bottom of
 * the viewport to reaching 70% of it, so it reverses when scrolling back up.
 */
export function Reveal({
  children,
  from = "up",
  distance = 36,
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 98%", "start 72%"],
  });

  // All transforms are built unconditionally; the variant is picked at the end.
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [from === "up" ? distance : 0, 0]);
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [from === "left" ? -distance : from === "right" ? distance : 0, 0],
  );
  const scale = useTransform(scrollYProgress, [0, 1], [from === "scale" ? 0.94 : 1, 1]);

  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div ref={ref} className={className} style={{ opacity, x, y, scale }}>
      {children}
    </motion.div>
  );
}

/** Scroll-linked vertical drift for decorative elements or image insets. */
export function Drift({
  children,
  distance = 30,
  className,
}: {
  children: React.ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

/** Image that slowly zooms out as it crosses the viewport. Parent must clip overflow. */
export function ParallaxImage({
  children,
  className = "absolute inset-0",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.14, 1.02]);

  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div ref={ref} className={className} style={{ scale }}>
      {children}
    </motion.div>
  );
}
