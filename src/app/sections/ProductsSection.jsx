"use client";

import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { allProducts, collectionsData, slugify } from "@/data/products-data";
import { EASE, fadeUp, stagger, revealOnScroll } from "@/lib/motion";
import SectionHeading from "@/app/components/SectionHeading";
import { CtaArrow } from "@/app/components/PrimaryButton";

const collections = collectionsData.map((collection) => ({
  ...collection,
  id: slugify(collection.title),
}));

const tabs = [
  { id: "all", label: "All Products", count: allProducts.length },
  ...collections.map((c) => ({
    id: c.id,
    label: c.title,
    count: c.products.length,
  })),
];

export default function ProductsSection() {
  // The selected tab lives in the URL (?collection=), so it is shareable and
  // always matches the address bar. An unknown or missing value shows all.
  const param = useSearchParams().get("collection");
  const activeTab = collections.some((c) => c.id === param) ? param : "all";

  // Next.js syncs useSearchParams with replaceState, so this re-renders the
  // tabs without a navigation, refetch or scroll jump.
  const selectTab = (id) =>
    window.history.replaceState(
      null,
      "",
      id === "all" ? "/products" : `/products?collection=${id}`,
    );

  const shown =
    activeTab === "all"
      ? collections
      : collections.filter((c) => c.id === activeTab);

  return (
    <section className="relative py-28 sm:py-32 lg:py-36 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          as="h1"
          label="Our Offerings"
          title="Our"
          highlight="Products"
        />

        <CollectionTabs activeTab={activeTab} onSelect={selectTab} />

        {/* On a tab switch the old list fades out; the new cards then reveal
            themselves as they scroll into view. */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="mt-12 lg:mt-16 space-y-20 lg:space-y-24"
          >
            {shown.map((c) => (
              <Collection key={c.id} collection={c} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function CollectionTabs({ activeTab, onSelect }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="relative"
    >
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200" />
      <div className="relative flex gap-2 sm:gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden justify-start sm:justify-center-safe">
        {tabs.map((tab) => (
          <TabButton
            key={tab.id}
            tab={tab}
            isActive={activeTab === tab.id}
            onClick={() => onSelect(tab.id)}
          />
        ))}
      </div>
    </motion.div>
  );
}

// The focus ring is drawn inside the button because the scrolling tab strip
// would clip one drawn outside it.
function TabButton({ tab, isActive, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`group relative shrink-0 px-4 py-3 sm:px-6 sm:py-4 cursor-pointer transition-colors duration-300 focus-visible:-outline-offset-2 ${
        isActive ? "text-brand-red" : "text-brand-gray hover:text-brand-black"
      }`}
    >
      <span className="flex flex-col sm:flex-row sm:items-center sm:gap-3 text-left sm:text-center">
        <span className="text-xs sm:text-base font-medium tracking-wide">
          {tab.label}
        </span>
        <span
          className={`inline-flex items-center justify-center min-w-6 h-5 sm:h-6 px-2 mt-1 sm:mt-0 text-xs font-medium rounded-full transition-colors duration-300 ${
            isActive
              ? "bg-brand-red text-white"
              : "bg-gray-100 text-brand-gray group-hover:bg-gray-200"
          }`}
        >
          {tab.count}
        </span>
      </span>
      {isActive && (
        <motion.span
          layoutId="collectionTab"
          className="absolute bottom-0 inset-x-0 h-0.5 bg-gradient-to-r from-brand-red-light to-brand-red-dark"
          transition={{ duration: 0.3, ease: EASE }}
        />
      )}
    </button>
  );
}

// The heading is shown for a single selected collection too, so the cards'
// h3s always sit under an h2.
function Collection({ collection }) {
  return (
    <div>
      <motion.div
        {...revealOnScroll}
        variants={fadeUp}
        className="mb-8 lg:mb-10"
      >
        <div className="flex items-center gap-8 mb-4">
          <h2 className="text-3xl lg:text-4xl font-light text-brand-black">
            {collection.title}
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent" />
        </div>
        <p className="text-base sm:text-lg text-brand-gray max-w-2xl">
          {collection.description}
        </p>
      </motion.div>

      <motion.ul
        {...revealOnScroll}
        variants={stagger}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        {collection.products.map((product) => (
          <motion.li key={product.id} variants={fadeUp}>
            <ProductCard product={product} />
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-brand-red/20 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] bg-gray-50">
        {/* The alt is empty because the name is already the link's text.
            Multiply blends the photos' white backgrounds into the gray frame. */}
        <Image
          src={`/products/index-products/${product.indexImage}`}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-6 mix-blend-multiply transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-normal leading-snug text-brand-black transition-colors duration-300 group-hover:text-brand-red">
          {product.name}
        </h3>
        <p className="mt-2 truncate text-brand-gray">{product.features?.[0]}</p>
        <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-medium text-brand-red">
          Learn More
          <CtaArrow className="size-4" />
        </span>
      </div>
    </Link>
  );
}
