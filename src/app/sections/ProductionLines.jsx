"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/app/components/SectionHeading";
import { productionContent } from "@/data/production-data";
import { fadeUp, revealOnScroll } from "@/lib/motion";

export default function ProductionLines() {
  return (
    <section id="production-lines" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label={productionContent.label}
          title={productionContent.title}
          highlight={productionContent.highlight}
          subtitle={productionContent.subtitle}
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {productionContent.productionLines.map(
            ({ id, title, description, icon: Icon, features }) => (
              <motion.div
                key={id}
                {...revealOnScroll}
                variants={fadeUp}
                className="group flex flex-col overflow-hidden rounded-2xl border border-brand-gray/20 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="flex-grow p-8 pb-6">
                  <div className="mb-6 w-fit rounded-xl bg-brand-gray/10 p-3 transition-colors duration-300 group-hover:bg-brand-red">
                    <Icon className="h-6 w-6 text-brand-gray transition-colors duration-300 group-hover:text-white" />
                  </div>

                  <h3 className="mb-3 text-xl font-medium leading-snug text-brand-black transition-colors duration-300 group-hover:text-brand-red">
                    {title}
                  </h3>

                  <p className="mb-6 text-sm leading-relaxed text-brand-gray">
                    {description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 px-8 pb-8">
                  {features.map((feature) => (
                    <span
                      key={feature}
                      className="inline-flex items-center rounded-full bg-brand-gray/10 px-3 py-1 text-xs font-medium text-brand-gray"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="h-1 bg-brand-gray/20 transition-colors duration-300 group-hover:bg-brand-red" />
              </motion.div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
