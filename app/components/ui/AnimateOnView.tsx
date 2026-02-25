"use client";

/**
 * AnimateOnView — reusable scroll-triggered animation wrapper
 * Per react-best-practices: keeps "use client" boundary minimal,
 * allowing parent Server Components to remain server-rendered.
 * Uses Framer Motion's useInView for intersection detection.
 */
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface AnimateOnViewProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Animation variant: fade-up (default), fade-in, slide-left, scale-in */
  variant?: "fade-up" | "fade-in" | "slide-left" | "scale-in";
  /** as — underlying element type */
  as?: "div" | "section" | "article" | "li" | "span";
}

const variants = {
  "fade-up": {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 },
  },
  "fade-in": {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  "slide-left": {
    hidden: { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0 },
  },
  "scale-in": {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 },
  },
};

export default function AnimateOnView({
  children,
  className,
  delay = 0,
  variant = "fade-up",
  as = "div",
}: AnimateOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  // once: true — re-running costs more, not helpful for portfolio
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });

  const MotionEl = motion[as];
  const activeVariant = shouldReduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : variants[variant];

  return (
    <MotionEl
      // @ts-expect-error motion element ref typing
      ref={ref}
      className={className}
      variants={activeVariant}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }}
    >
      {children}
    </MotionEl>
  );
}

/**
 * StaggerContainer — wraps children with staggered entrance
 */
export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.08,
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        visible: { transition: { staggerChildren: staggerDelay } },
        hidden: {},
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerItem — child of StaggerContainer
 */
export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
      }}
    >
      {children}
    </motion.div>
  );
}
