"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import PrimaryButton, { CtaArrow } from "@/app/components/PrimaryButton";
import { heroContent } from "@/data/hero-data";
import { fadeUp, stagger } from "@/lib/motion";

export default function HeroBanner() {
  return (
    // At least one screen tall. On short screens it grows instead of letting
    // the text slide under the transparent header (pt-28 keeps it clear).
    <section className="relative flex min-h-dvh flex-col justify-end overflow-hidden bg-brand-black px-6 pb-8 pt-28 sm:px-10 lg:px-12 lg:pb-12">
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/pharma-video.mp4" type="video/mp4" />
      </video>

      {/* Darkest at the bottom, where the text sits. On phones the text reaches
          about 3/4 up the screen, where the overlay is still 40% black. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/50 to-black/30" />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative max-w-4xl"
      >
        <motion.h1
          variants={fadeUp}
          className="mb-6 text-balance text-4xl font-light leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          <span className="block">{heroContent.headline}</span>
          {heroContent.headlineHighlight}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mb-8 max-w-2xl text-lg font-light leading-relaxed text-gray-300 sm:mb-12 sm:text-xl lg:text-2xl"
        >
          {heroContent.subheadline}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <PrimaryButton href="/contact">
            {heroContent.ctaPrimary}
            <CtaArrow />
          </PrimaryButton>
          <Link
            href="/products"
            className="group inline-flex items-center justify-center gap-3 rounded-lg border border-white px-8 py-4 text-lg font-medium text-white transition duration-300 hover:bg-white/10 motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]"
          >
            {heroContent.ctaSecondary}
            <CtaArrow />
          </Link>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-6 sm:mt-8">
          <Link
            href="/about#certificates"
            className="inline-flex items-start gap-3 text-xs font-medium uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 hover:text-white"
          >
            <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0" />
            {/* Dividers show from sm up. On phones the list wraps with plain
                gaps, so no line starts with a divider. */}
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {heroContent.certifications.map((cert, index) => (
                <span
                  key={cert}
                  className="flex items-center gap-4 whitespace-nowrap"
                >
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-3 w-px bg-white/30 sm:block"
                    />
                  )}
                  {cert}
                </span>
              ))}
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
