"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { EASE, fadeUp, revealOnScroll } from "@/lib/motion";
import PrimaryButton, { CtaArrow } from "@/app/components/PrimaryButton";

const sectionTitle = "text-xl sm:text-2xl text-brand-black";

const ImageDisplay = ({ images, alt }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  // Stable, so the modal's effect runs once per opening.
  const close = useCallback(() => setSelectedImage(null), []);

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center">
        {images.map((src, index) => (
          <ImageCard
            key={src}
            src={src}
            alt={`${alt} ${index + 1}`}
            onClick={() =>
              setSelectedImage({ src, alt: `${alt} ${index + 1}` })
            }
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <ImageModal
            src={selectedImage.src}
            alt={selectedImage.alt}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </>
  );
};

const ImageCard = ({ src, alt, onClick }) => (
  <motion.button
    type="button"
    whileHover={{ y: -4 }}
    transition={{ duration: 0.25, ease: EASE }}
    className="w-full max-w-80 h-64 relative overflow-hidden group cursor-zoom-in bg-gray-50 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
    onClick={onClick}
    aria-label={`Enlarge ${alt}`}
  >
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, 320px"
      className="object-contain"
    />
    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
  </motion.button>
);

// The backdrop fades while the image zooms in slightly.
const ImageModal = ({ src, alt, onClose }) => {
  const closeButton = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButton.current.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      // The close button is the only focusable element, so Tab stays on it.
      if (e.key === "Tab") {
        e.preventDefault();
        closeButton.current.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      onClick={onClose}
    >
      <motion.div
        className="relative rounded-2xl overflow-hidden shadow-2xl bg-white"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={1600}
          sizes="80vw"
          className="w-auto h-auto max-h-[80vh] max-w-[80vw] object-contain rounded-2xl"
        />
        <button
          ref={closeButton}
          type="button"
          onClick={onClose}
          aria-label="Close image"
          className="absolute top-2 right-2 p-1 bg-brand-red text-white rounded-full shadow-md hover:bg-brand-red-dark transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>
      </motion.div>
    </motion.div>
  );
};

// The active underline slides between tabs.
const TabButton = ({ label, isActive, onClick }) => (
  <button
    type="button"
    aria-pressed={isActive}
    className={`px-4 py-2 -mb-px relative transition-colors duration-200 cursor-pointer ${
      isActive ? "text-brand-red" : "text-brand-gray hover:text-brand-black"
    }`}
    onClick={onClick}
  >
    {label}
    {isActive && (
      <motion.span
        layoutId="activeTab"
        className="absolute bottom-0 inset-x-0 h-0.5 bg-gradient-to-r from-brand-red-light to-brand-red-dark"
        transition={{ duration: 0.3, ease: EASE }}
      />
    )}
  </button>
);

// Only tabs with content are shown, and the block is hidden when there are none.
const DetailTabs = ({ product, gallery }) => {
  const tabs = [];
  if (product.pharmapack) tabs.push({ id: "pharmapack", label: "Pharmapack" });
  if (product.privateLabeling?.length) {
    tabs.push({ id: "private-labeling", label: "Private Labeling" });
  }
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);

  if (tabs.length === 0) return null;

  return (
    <motion.div
      {...revealOnScroll}
      variants={fadeUp}
      className="pt-6 sm:pt-8 border-t border-gray-200"
    >
      <div className="flex gap-3 border-b border-gray-200">
        {tabs.map((tab) => (
          <TabButton
            key={tab.id}
            label={tab.label}
            isActive={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          />
        ))}
      </div>

      {/* Quick cross-fade on switch; none on first render, since the whole
          block already reveals on scroll. */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          className="pt-6"
          key={activeTab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          {activeTab === "pharmapack" ? (
            <PharmapackTab product={product} images={gallery.pharmapack} />
          ) : (
            <PrivateLabelingTab
              product={product}
              images={gallery.privateLabeling}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

const PharmapackTab = ({ product, images }) => (
  <div className="space-y-6">
    <ImageDisplay images={images} alt={`${product.name} Pharmapack`} />
    <FeatureList features={product.pharmapack.uniqueFeatures} />
  </div>
);

const PrivateLabelingTab = ({ product, images }) => (
  <div className="space-y-8">
    {product.privateLabeling.map(({ clientName, uniqueFeatures }) => (
      <div key={clientName} className="space-y-4">
        <h3 className="text-brand-black font-medium text-lg">{clientName}</h3>
        <ImageDisplay
          images={images[clientName]}
          alt={`${product.name} - ${clientName}`}
        />
        <FeatureList features={uniqueFeatures} />
      </div>
    ))}
  </div>
);

// The one bullet style used by every list on the page. The em offset centers
// it on the first line at any text size.
const Bullet = () => (
  <span
    aria-hidden="true"
    className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0 mt-[0.6em]"
  />
);

const FeatureList = ({ features }) => {
  if (!features?.length) return null;

  return (
    <ul className="space-y-2 text-brand-gray">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3">
          <Bullet />
          {feature}
        </li>
      ))}
    </ul>
  );
};

// Shows the first and last features on purpose. The second one is the long
// description, shown as the overview beside the image.
const KeyFeatures = ({ features }) => {
  const displayed = [...new Set([features[0], features.at(-1)])];

  return (
    <motion.div
      {...revealOnScroll}
      variants={fadeUp}
      className="pt-6 sm:pt-8 border-t border-gray-200"
    >
      <h2 className={sectionTitle}>Key Features</h2>
      <ul className="mt-5 space-y-3 text-base sm:text-lg leading-relaxed text-brand-gray">
        {displayed.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Bullet />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const ClosingCTA = () => (
  <motion.div
    {...revealOnScroll}
    variants={fadeUp}
    className="flex flex-col items-center gap-6 text-center pt-10 sm:pt-12 border-t border-gray-200"
  >
    <p className="font-heading text-xl sm:text-2xl text-brand-black text-balance">
      Interested in this product under your own brand?
    </p>
    <PrimaryButton href="/contact">
      Start Your Project
      <CtaArrow />
    </PrimaryButton>
  </motion.div>
);

// The summary beside the image. It fades in as one block, as part of the
// mount sequence in ProductDetailClient.
export default function ProductInfo({ product }) {
  return (
    <motion.div variants={fadeUp} className="max-w-2xl">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-brand-black leading-[1.1] tracking-tight">
        {product.name}
      </h1>
      {/* features[0] is listed under Key Features, so it isn't repeated here. */}
      <p className="mt-6 text-base sm:text-lg leading-relaxed text-brand-gray">
        {product.features?.[1]}
      </p>

      <h2 className={`mt-10 ${sectionTitle}`}>Key Specifications</h2>
      <dl className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
        {product.keySpecifications.map(({ spec, value }) => (
          <div key={spec} className="flex justify-between gap-6 py-3">
            <dt className="font-medium text-brand-black">{spec}</dt>
            <dd className="text-right text-brand-gray">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10">
        <PrimaryButton href="/contact" className="w-full sm:w-auto">
          Request a Quote
          <CtaArrow />
        </PrimaryButton>
        <p className="mt-3 text-sm text-brand-gray">
          Get pricing, minimum order quantities and private label options.
        </p>
      </div>
    </motion.div>
  );
}

// Full width, below the image and summary. Each block reveals on scroll.
export function ProductDetails({ product, gallery }) {
  return (
    <div className="mt-16 lg:mt-24 space-y-12 sm:space-y-16">
      <KeyFeatures features={product.features} />
      <DetailTabs product={product} gallery={gallery} />
      <ClosingCTA />
    </div>
  );
}
