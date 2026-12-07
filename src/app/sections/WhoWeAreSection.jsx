"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "../components/SectionHeading";
import { whoWeAreContent } from "@/data/who-we-are-data";
import { fadeUp, stagger, revealOnScroll, underline } from "@/lib/motion";

export default function WhoWeAreSection() {
  return (
    // Extra top padding clears the fixed header, since this is the first section.
    <section className="pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          as="h1"
          label="About Us"
          title="Who"
          highlight="We Are"
        />

        <motion.div
          variants={stagger}
          {...revealOnScroll}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-start mb-12 lg:mb-16"
        >
          <motion.div variants={fadeUp} className="space-y-8 lg:space-y-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-light text-brand-black leading-tight">
              Two Decades of{" "}
              <span className="relative font-sans font-normal text-brand-red">
                Toll Manufacturing
                <motion.span
                  variants={underline}
                  className="absolute -bottom-1 left-0 h-0.5 bg-brand-red/40"
                />
              </span>
            </h2>

            <div className="space-y-6 lg:space-y-8 text-base sm:text-lg lg:text-xl text-brand-gray leading-relaxed">
              {/* The years figure comes from the current date, so the
                  prerendered HTML can disagree with the browser after New Year. */}
              {whoWeAreContent.descriptionParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  suppressHydrationWarning
                  dangerouslySetInnerHTML={{ __html: paragraph }}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="relative h-[400px] sm:h-[500px] lg:h-[600px] xl:h-[700px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/formulation.jpg"
              alt="Technician in protective clothing operating laboratory equipment"
              fill
              className="object-cover"
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black/30 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-brand-red/5" />
          </motion.div>
        </motion.div>

        <motion.div
          variants={stagger}
          {...revealOnScroll}
          className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 lg:gap-12 py-4 mb-12 lg:mb-16"
        >
          {whoWeAreContent.stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="text-center"
            >
              {/* The years stat is date-based too (see the note above). */}
              <div
                suppressHydrationWarning
                className="text-4xl sm:text-5xl lg:text-6xl font-extralight tracking-tight text-brand-black mb-3"
              >
                {stat.number}
              </div>
              <div className="text-xs sm:text-sm font-medium uppercase tracking-wider leading-snug text-brand-gray">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={stagger}
          {...revealOnScroll}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-6 xl:gap-8"
        >
          {whoWeAreContent.coreValues.map((value) => (
            <motion.div
              key={value.title}
              variants={fadeUp}
              className="group relative rounded-2xl lg:rounded-3xl border border-gray-100 hover:border-brand-red/20 bg-white shadow-sm hover:shadow-xl transition-[box-shadow,border-color] duration-300 p-6 sm:p-8"
            >
              <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-br from-transparent via-transparent to-gray-50/50 group-hover:to-brand-red/5 transition-colors duration-300" />

              <div className="relative">
                <div className="w-14 h-14 mb-6 flex items-center justify-center rounded-2xl bg-gray-50 group-hover:bg-brand-red/10 transition-colors duration-300">
                  <value.icon className="w-7 h-7 text-brand-gray group-hover:text-brand-red transition-colors duration-300" />
                </div>

                <h3 className="text-lg sm:text-xl lg:text-2xl font-medium text-brand-black mb-4 leading-tight group-hover:text-brand-red transition-colors duration-300">
                  {value.title}
                </h3>

                <p className="text-brand-gray text-sm sm:text-base leading-relaxed">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
