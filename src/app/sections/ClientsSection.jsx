"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import PrimaryButton, { CtaArrow } from "@/app/components/PrimaryButton";
import SectionHeading from "@/app/components/SectionHeading";
import { clients, clientsContent } from "@/data/clients-data";
import { EASE, fadeUp, revealOnScroll } from "@/lib/motion";

const cardClass =
  "relative flex flex-col items-center justify-center rounded-2xl border border-brand-gray/10 bg-white p-4 md:p-5";

// The logo turns from gray to color and the name fades in only inside a
// `group`, which only the linked cards have.
function ClientLogo({ client }) {
  return (
    <>
      <div className="relative h-24 w-full md:h-32">
        <Image
          src={`/clients/${client.logo}`}
          alt={`${client.name} logo`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
          className="object-contain p-3 grayscale transition-all duration-300 group-hover:grayscale-0 md:p-4"
        />
      </div>
      {/* Visual only: the logo's alt text already names the client. */}
      <span
        aria-hidden="true"
        className="mt-2 text-center text-xs font-light tracking-wider text-brand-gray opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:text-sm"
      >
        {client.name}
      </span>
    </>
  );
}

export default function ClientsSection() {
  return (
    <section id="clients" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label={clientsContent.label}
          title={clientsContent.title}
          highlight={clientsContent.highlight}
          subtitle={clientsContent.subtitle}
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6 lg:grid-cols-5 xl:grid-cols-6">
          {clients.map((client) =>
            client.website ? (
              <motion.a
                key={client.id}
                href={client.website}
                target="_blank"
                rel="noopener noreferrer"
                {...revealOnScroll}
                variants={fadeUp}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: EASE }}
                className={`group ${cardClass} transition-[border-color,box-shadow] duration-300 hover:border-brand-gray/20 hover:shadow-lg`}
              >
                <ClientLogo client={client} />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-black/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </motion.a>
            ) : (
              // No website: a static card that does not look or act clickable.
              <motion.div
                key={client.id}
                {...revealOnScroll}
                variants={fadeUp}
                className={cardClass}
              >
                <ClientLogo client={client} />
              </motion.div>
            ),
          )}
        </div>

        <motion.div
          {...revealOnScroll}
          variants={fadeUp}
          className="mt-20 rounded-3xl border border-gray-100 bg-gray-50 px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          <h3 className="text-balance text-2xl font-light text-brand-black sm:text-3xl">
            {clientsContent.ctaTitle}
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-brand-gray sm:text-lg">
            {clientsContent.ctaText}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-8">
            <PrimaryButton href="/contact">
              {clientsContent.ctaPrimary}
              <CtaArrow />
            </PrimaryButton>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-lg font-medium text-brand-red transition-colors duration-300 hover:text-brand-red-dark"
            >
              {clientsContent.ctaSecondary}
              <CtaArrow />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
