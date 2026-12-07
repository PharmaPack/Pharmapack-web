"use client";

import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { processContent } from "@/data/process-data";
import { fadeUp, stagger, revealOnScroll } from "@/lib/motion";

export default function OurProcess() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Methodology"
          title="Our"
          highlight="Process"
          subtitle={processContent.subtitle}
        />

        {/* Each card spans 2 columns of a 4- or 6-column grid, so the last
            row of the five steps can be centered. */}
        <motion.div
          variants={stagger}
          {...revealOnScroll}
          className="grid gap-8 lg:gap-12 xl:gap-16 md:grid-cols-4 xl:grid-cols-6"
        >
          {processContent.processSteps.map((step, index) => (
            <motion.div
              key={step.title}
              variants={fadeUp}
              className="group relative rounded-2xl lg:rounded-3xl border border-gray-100 hover:border-brand-red/20 bg-white shadow-sm hover:shadow-xl transition-[box-shadow,border-color] duration-300 p-6 sm:p-10 lg:p-12 md:col-span-2 md:last:col-start-2 xl:last:col-start-auto xl:nth-4:col-start-2"
            >
              <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-br from-transparent via-transparent to-gray-50/50 group-hover:to-brand-red/5 transition-colors duration-300" />

              <div className="absolute -top-6 left-8 w-12 h-12 flex items-center justify-center rounded-full border-2 border-gray-200 group-hover:border-brand-red bg-white shadow-sm text-sm font-medium text-brand-gray group-hover:text-brand-red transition-colors duration-300">
                {index + 1}
              </div>

              <div className="relative space-y-8 text-center">
                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-2xl bg-gray-50 group-hover:bg-brand-red/10 transition-colors duration-300">
                  <step.icon className="w-7 h-7 text-brand-gray group-hover:text-brand-red transition-colors duration-300" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-medium text-brand-black leading-tight group-hover:text-brand-red transition-colors duration-300">
                  {step.title}
                </h3>

                <p className="text-brand-gray text-base sm:text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
