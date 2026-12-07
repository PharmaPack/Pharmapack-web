"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { whoWeAreContent } from "@/data/who-we-are-data";
import { fadeUp, stagger, revealOnScroll } from "@/lib/motion";

export default function CertificatesSection() {
  return (
    <section
      id="certificates"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Quality Assurance"
          title="International"
          highlight="Certificates"
          subtitle={whoWeAreContent.certificates.subtitle}
        />

        {/* Each card spans 2 columns of a 4- or 6-column grid, so the last
            row of the five certificates can be centered. */}
        <motion.div
          variants={stagger}
          {...revealOnScroll}
          className="grid gap-6 lg:gap-8 md:grid-cols-4 lg:grid-cols-6"
        >
          {whoWeAreContent.certificates.certifications.map((cert) => (
            <motion.div
              key={cert.name}
              variants={fadeUp}
              className="group relative rounded-2xl lg:rounded-3xl border border-gray-100 hover:border-brand-red/20 bg-white shadow-sm hover:shadow-xl transition-[box-shadow,border-color] duration-300 p-6 sm:p-8 md:col-span-2 md:last:col-start-2 lg:last:col-start-auto lg:nth-4:col-start-2"
            >
              <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-br from-transparent via-transparent to-gray-50/50 group-hover:to-brand-red/5 transition-colors duration-300" />

              <div className="relative flex flex-col h-full">
                <div className="w-14 h-14 mb-6 flex items-center justify-center rounded-2xl bg-gray-50 group-hover:bg-brand-red/10 transition-colors duration-300">
                  <cert.icon className="w-7 h-7 text-brand-gray group-hover:text-brand-red transition-colors duration-300" />
                </div>

                <div className="flex-1 mb-6">
                  <h3 className="text-xl font-medium text-brand-black mb-3 leading-tight group-hover:text-brand-red transition-colors duration-300">
                    {cert.name}
                  </h3>

                  <p className="text-brand-gray text-sm leading-relaxed mb-4">
                    {cert.description}
                  </p>

                  <span className="inline-block px-3 py-1 bg-brand-red/10 text-xs font-medium text-brand-red rounded-lg">
                    {cert.year}
                  </span>
                </div>

                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View Certificate: ${cert.name} (PDF, opens in a new tab)`}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-dark text-sm font-medium text-white shadow-sm hover:shadow-md transition-[background-color,box-shadow] duration-200"
                >
                  View Certificate
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          variants={fadeUp}
          {...revealOnScroll}
          className="mt-16 text-center text-sm text-brand-gray"
        >
          Each certificate opens as a PDF in a new tab.
        </motion.p>
      </div>
    </section>
  );
}
