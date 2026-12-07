"use client";

import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { whoWeAreContent } from "@/data/who-we-are-data";
import { fadeUp, stagger, revealOnScroll } from "@/lib/motion";

export default function DistributionChannelsSection() {
  return (
    <section
      id="distribution-channels"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Distribution Network"
          title="Distribution"
          highlight="Channels"
        />

        {/* Each card spans 2 columns of a 4- or 6-column grid, so a lone
            last card can be centered. */}
        <motion.div
          variants={stagger}
          {...revealOnScroll}
          className="grid gap-8 lg:gap-10 md:grid-cols-4 lg:grid-cols-6"
        >
          {whoWeAreContent.distributionChannels.map((channel) => (
            <motion.div
              key={channel.name}
              variants={fadeUp}
              className="group relative rounded-2xl lg:rounded-3xl border border-gray-100 hover:border-brand-red/20 bg-white shadow-sm hover:shadow-xl transition-[box-shadow,border-color] duration-300 p-6 sm:p-8 md:col-span-2 md:last:col-start-2 lg:last:col-start-auto"
            >
              <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-br from-transparent via-transparent to-gray-50/50 group-hover:to-brand-red/5 transition-colors duration-300" />

              <div className="relative">
                <div className="w-14 h-14 mb-6 flex items-center justify-center rounded-2xl bg-gray-50 group-hover:bg-brand-red/10 transition-colors duration-300">
                  <channel.icon className="w-7 h-7 text-brand-gray group-hover:text-brand-red transition-colors duration-300" />
                </div>

                <h3 className="text-xl sm:text-2xl font-medium text-brand-black mb-4 group-hover:text-brand-red transition-colors duration-300">
                  {channel.name}
                </h3>

                <p className="text-brand-gray text-sm sm:text-base leading-relaxed mb-4">
                  {channel.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {channel.regions.map((region) => (
                    <span
                      key={region}
                      className="px-3 py-1 bg-gray-100 group-hover:bg-brand-red/10 text-xs font-medium text-brand-gray group-hover:text-brand-red rounded-full transition-colors duration-300"
                    >
                      {region}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
