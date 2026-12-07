"use client";

import { useEffect, useRef, useState } from "react";
import { motion, animate, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import PrimaryButton, { CtaArrow } from "@/app/components/PrimaryButton";
import SectionHeading from "@/app/components/SectionHeading";
import { introContent } from "@/data/intro-data";
import { EASE, fadeUp, stagger, revealOnScroll } from "@/lib/motion";

const formatters = {
  plus: (n) => `${n}+`,
  // 5000000 -> "5M+", 2300000 -> "2.3M+"
  millions: (n) => `${Number((n / 1e6).toFixed(1))}M+`,
};

// Counts up from 0 the first time the metric scrolls into view. The server
// HTML and visitors who prefer reduced motion get the final value directly.
function Metric({ value, format, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(value);
  const formatValue = formatters[format];

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value, inView, reduceMotion]);

  return (
    <div ref={ref} className="text-center">
      {/* The years value is date-based, so it can differ from the prerendered
          HTML right after New Year until the next deploy. */}
      <div
        suppressHydrationWarning
        className="text-4xl sm:text-5xl lg:text-6xl font-extralight tracking-tight text-brand-black mb-3"
      >
        {formatValue(count)}
      </div>
      <div className="text-xs sm:text-sm font-medium uppercase tracking-wider leading-snug text-brand-gray">
        {label}
      </div>
    </div>
  );
}

export default function IntroSection() {
  return (
    <section className="overflow-hidden bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              label={introContent.label}
              title={introContent.title}
              highlight={introContent.highlight}
            />

            <motion.div {...revealOnScroll} variants={stagger}>
              <motion.p
                variants={fadeUp}
                className="max-w-2xl text-2xl font-extralight leading-relaxed text-brand-gray md:text-3xl"
              >
                {introContent.subtitle}
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-brand-gray md:text-xl"
              >
                {introContent.description}
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-12 flex flex-col gap-6 sm:flex-row"
              >
                <PrimaryButton href="/contact">
                  {introContent.ctaPrimary}
                  <CtaArrow />
                </PrimaryButton>

                <a
                  href="#services"
                  className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg border border-gray-500 px-8 py-4 text-lg font-medium text-brand-black transition duration-300 hover:border-brand-red hover:text-white motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]"
                >
                  {/* Red fill that slides in from the left on hover. */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-brand-red transition-transform duration-300 group-hover:translate-x-0"
                  />
                  <span className="relative inline-flex items-center gap-3">
                    {introContent.ctaSecondary}
                    <CtaArrow />
                  </span>
                </a>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            {...revealOnScroll}
            variants={fadeUp}
            className="relative h-[420px] sm:h-[600px] lg:col-span-5 lg:h-[700px]"
          >
            <Image
              src="/medicine.jpg"
              alt="Gloved hand holding a flask of blue liquid next to a microscope in a lab"
              fill
              sizes="(max-width: 1023px) 100vw, 460px"
              className="rounded-2xl object-cover shadow-2xl"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-brand-black/20 via-transparent to-transparent" />

            {/* The right card stops at -right-4 so it stays inside the section's px-6 padding. */}
            {introContent.achievements.map(
              ({ title, subtitle, icon: Icon }, index) => (
                <div
                  key={title}
                  className={`absolute ${
                    index === 0
                      ? "left-4 top-8 lg:-left-8"
                      : "bottom-8 right-4 lg:-right-4"
                  } flex items-center gap-4 rounded-2xl bg-white/95 p-6 shadow-xl backdrop-blur-xl`}
                >
                  <Icon className="h-8 w-8 text-brand-red" />
                  <div>
                    <div className="text-2xl font-bold text-brand-black">
                      {title}
                    </div>
                    <div className="text-sm text-brand-gray">{subtitle}</div>
                  </div>
                </div>
              ),
            )}
          </motion.div>
        </div>

        <motion.div
          {...revealOnScroll}
          variants={fadeUp}
          className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4"
        >
          {introContent.metrics.map((metric) => (
            <Metric key={metric.label} {...metric} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
