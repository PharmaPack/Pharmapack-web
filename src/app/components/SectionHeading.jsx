"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, revealOnScroll, underline } from "@/lib/motion";

// The heading used at the top of every section: a small label between two
// lines, a large title with a red highlighted part, and an optional subtitle.
//
// as="h1" is for the first section of a page. It also animates on mount
// instead of on scroll, because it is visible on first paint.
export default function SectionHeading({
  label,
  title,
  highlight,
  subtitle,
  as = "h2",
  align = "center",
  className = "",
}) {
  const Heading = as === "h1" ? motion.h1 : motion.h2;
  const reveal =
    as === "h1" ? { initial: "hidden", animate: "visible" } : revealOnScroll;
  const centered = align === "center";

  return (
    <motion.div
      variants={stagger}
      {...reveal}
      className={`mb-16 lg:mb-20 ${centered ? "text-center" : ""} ${className}`}
    >
      <motion.div
        variants={fadeUp}
        className="inline-flex items-center gap-4 mb-6 sm:mb-8"
      >
        {centered && (
          <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-brand-gray" />
        )}
        <span className="text-xs sm:text-sm font-medium text-brand-gray tracking-[0.2em] uppercase">
          {label}
        </span>
        <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-brand-gray to-transparent" />
      </motion.div>

      <Heading
        variants={fadeUp}
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-brand-black tracking-tight leading-[1.1]"
      >
        {title}{" "}
        <span className="relative font-sans font-normal text-brand-red">
          {highlight}
          <motion.span
            variants={underline}
            className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-brand-red/60 to-transparent"
          />
        </span>
      </Heading>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={`mt-6 lg:mt-8 max-w-3xl text-lg sm:text-xl text-brand-gray leading-relaxed font-light ${
            centered ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
