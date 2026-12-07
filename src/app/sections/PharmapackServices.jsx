"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowRight, CircleCheckBig } from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";
import { servicesContent } from "@/data/services-data";
import { EASE, fadeUp, revealOnScroll } from "@/lib/motion";

export default function PharmapackServices() {
  const [activeService, setActiveService] = useState(
    servicesContent.services[0],
  );

  return (
    <section id="services" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label={servicesContent.label}
          title={servicesContent.title}
          highlight={servicesContent.highlight}
          subtitle={servicesContent.subtitle}
        />

        <motion.div
          {...revealOnScroll}
          variants={fadeUp}
          className="grid min-h-[700px] overflow-hidden rounded-3xl border border-brand-gray/10 bg-white shadow-2xl lg:grid-cols-5"
        >
          <div className="bg-gray-50 p-6 lg:col-span-2">
            <div className="mb-6">
              <h3 className="mb-2 text-xl font-medium text-brand-black">
                {servicesContent.portfolioTitle}
              </h3>
              <p className="text-sm font-light text-brand-gray">
                {servicesContent.portfolioSubtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={servicesContent.portfolioTitle}
              className="space-y-3"
            >
              {servicesContent.services.map((service, index) => {
                const isActive = activeService.id === service.id;
                return (
                  <button
                    key={service.id}
                    id={`service-tab-${service.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="service-panel"
                    onClick={() => setActiveService(service)}
                    className={`group relative w-full cursor-pointer rounded-2xl p-4 text-left transition-all duration-300 ${
                      isActive
                        ? "translate-x-2 bg-brand-red text-white shadow-lg"
                        : "border border-brand-gray/20 bg-white text-brand-gray shadow-sm hover:translate-x-1 hover:border-brand-red/30 hover:bg-brand-red/5"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex items-center gap-3">
                          <div
                            className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                              isActive ? "bg-white" : "bg-brand-red"
                            }`}
                          />
                          <span className="text-xs font-medium uppercase tracking-wider">
                            Step {index + 1}
                          </span>
                        </div>
                        <h4 className="truncate text-base font-medium leading-tight">
                          {service.shortTitle}
                        </h4>
                      </div>

                      <ArrowRight
                        className={`h-4 w-4 transition-all duration-300 ${
                          isActive
                            ? "translate-x-1 text-white"
                            : "text-brand-gray group-hover:translate-x-1 group-hover:text-brand-red"
                        }`}
                      />
                    </div>

                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 top-0 w-1 rounded-r-full bg-white/30"
                        transition={{ duration: 0.3, ease: EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col p-6 lg:col-span-3 lg:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeService.id}
                id="service-panel"
                role="tabpanel"
                aria-labelledby={`service-tab-${activeService.id}`}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="flex h-full flex-col"
              >
                {/* Fixed height on small screens; on lg it fills whatever the text leaves. */}
                <div className="relative mb-6 h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-gray/5 to-brand-gray/10 sm:h-80 lg:h-full">
                  <Image
                    src={activeService.image}
                    alt={`${activeService.title} service`}
                    fill
                    sizes="(max-width: 1023px) 100vw, 720px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black/20 via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col">
                  <h3 className="mb-4 text-2xl font-light text-brand-black md:text-3xl">
                    {activeService.title}
                  </h3>

                  <p className="mb-6 flex-grow text-base leading-relaxed text-brand-gray">
                    {activeService.description}
                  </p>

                  <h4 className="mb-3 text-sm font-medium uppercase tracking-wider text-brand-black">
                    {servicesContent.capabilitiesTitle}
                  </h4>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeService.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 rounded-lg border border-brand-red/10 bg-brand-red/5 p-2"
                      >
                        <CircleCheckBig className="h-3 w-3 flex-shrink-0 text-brand-red" />
                        <span className="text-xs font-medium text-brand-black">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
