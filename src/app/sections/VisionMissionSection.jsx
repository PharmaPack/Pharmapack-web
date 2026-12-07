"use client";

import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { visionMissionContent } from "@/data/vision-mission-data";
import { fadeUp, stagger, revealOnScroll } from "@/lib/motion";

export default function VisionMissionSection() {
  return (
    <section
      id="vision-mission"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Our Foundation"
          title="Vision &"
          highlight="Mission"
          subtitle={visionMissionContent.subtitle}
        />

        <motion.div
          variants={stagger}
          {...revealOnScroll}
          className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16"
        >
          {visionMissionContent.cards.map((card) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              className="group relative rounded-2xl lg:rounded-3xl border border-gray-100 hover:border-brand-red/20 bg-white shadow-sm hover:shadow-xl transition-[box-shadow,border-color] duration-300 p-6 sm:p-8"
            >
              <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-br from-transparent via-transparent to-gray-50/50 group-hover:to-brand-red/5 transition-colors duration-300" />

              <div className="relative">
                <div className="w-14 h-14 mb-6 md:mb-8 flex items-center justify-center rounded-2xl bg-gray-50 group-hover:bg-brand-red/10 transition-colors duration-300">
                  <card.icon className="w-7 h-7 text-brand-gray group-hover:text-brand-red transition-colors duration-300" />
                </div>

                <h3 className="text-2xl md:text-3xl font-medium text-brand-black mb-4 md:mb-6 tracking-tight group-hover:text-brand-red transition-colors duration-300">
                  {card.title}
                </h3>

                <p className="text-base md:text-lg text-brand-gray leading-[1.8] font-light">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          {...revealOnScroll}
          className="mt-16 md:mt-20 pt-12 md:pt-16 border-t border-gray-100 text-center"
        >
          <p className="max-w-xl md:max-w-2xl mx-auto text-base md:text-lg text-brand-gray font-light leading-relaxed">
            {visionMissionContent.bottomStatement}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
