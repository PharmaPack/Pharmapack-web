"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";
import Breadcrumb from "./Breadcrumb";
import ProductImage from "./ProductImage";
import ProductInfo, { ProductDetails } from "./ProductInfo";

export default function ProductDetailClient({ product, collection, gallery }) {
  // On mount, every descendant using the `fadeUp` variant (breadcrumb, back
  // link, image, summary) fades up in sequence. Content further down reveals
  // itself on scroll.
  return (
    <motion.div variants={stagger} initial="hidden" animate="visible">
      <Breadcrumb collection={collection} productName={product.name} />
      <motion.div variants={fadeUp}>
        <Link
          href="/products"
          className="group inline-flex items-center gap-2 mb-8 sm:mb-12 px-4 py-3 -ml-4 text-sm sm:text-base font-medium text-brand-red hover:bg-brand-red/5 rounded-lg transition-colors duration-300"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="hidden sm:inline">Back to Products</span>
          <span className="sm:hidden">Back</span>
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <ProductImage product={product} />
        <ProductInfo product={product} />
      </div>

      <ProductDetails product={product} gallery={gallery} />
    </motion.div>
  );
}
