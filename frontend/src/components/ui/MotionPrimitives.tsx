"use client";

import React from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * 1. Top Scroll Progress Bar (Solar Amber -> Eco Emerald gradient)
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-solar-amber via-amber-400 to-eco-emerald shadow-[0_0_10px_rgba(245,158,11,0.5)]"
    />
  );
}

/**
 * 2. Smooth Scroll-Reveal Wrapper for Sections & Cards
 */
export function FadeInUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 3. Staggered Grid / List Reveal
 */
export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.07,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 4. Tactile Spring Button Link (internal Links & external WhatsApp/Tel/Maps)
 */
interface MotionActionProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  fullWidthOnMobile?: boolean;
}

export function MotionActionLink({
  href,
  children,
  className = "",
  external = false,
  fullWidthOnMobile = true,
}: MotionActionProps) {
  return (
    <motion.div
      whileHover={{ y: -2.5, scale: 1.015 }}
      whileTap={{ scale: 0.96, y: 0 }}
      transition={{ type: "spring", stiffness: 450, damping: 24 }}
      className={fullWidthOnMobile ? "inline-block w-full sm:w-auto" : "inline-block"}
    >
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`group btn-solar-shimmer ${className}`}
        >
          {children}
        </a>
      ) : (
        <Link href={href} className={`group btn-solar-shimmer ${className}`}>
          {children}
        </Link>
      )}
    </motion.div>
  );
}

/**
 * 5. Tactile Spring Button Wrapper for interactive actions
 */
export function MotionButton({
  children,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  ariaLabel,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileHover={disabled ? undefined : { y: -2, scale: 1.01 }}
      whileTap={disabled ? undefined : { scale: 0.965, y: 0 }}
      transition={{ type: "spring", stiffness: 460, damping: 24 }}
      className={`group btn-solar-shimmer ${className}`}
    >
      {children}
    </motion.button>
  );
}
