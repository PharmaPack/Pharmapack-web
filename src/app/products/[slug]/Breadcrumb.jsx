"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { fadeUp } from "@/lib/motion";

export default function Breadcrumb({ collection, productName }) {
  return (
    <motion.nav
      variants={fadeUp}
      aria-label="Breadcrumb"
      className="mb-8 sm:mb-12 mt-18 sm:mt-16"
    >
      <ol className="flex items-center space-x-1 sm:space-x-2 text-sm sm:text-base text-brand-gray bg-gray-50/80 rounded-lg sm:rounded-xl px-4 sm:px-6 py-2.5 sm:py-3 border border-gray-100 overflow-x-auto">
        <li className="shrink-0">
          <Link
            href="/products"
            className="hover:text-brand-red transition-colors duration-200 font-medium whitespace-nowrap"
          >
            Products
          </Link>
        </li>
        <li className="flex items-center shrink-0">
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 mx-2 sm:mx-3 text-gray-400" />
          <Link
            href={`/products?collection=${collection.id}`}
            className="hover:text-brand-red transition-colors duration-200 font-medium whitespace-nowrap"
          >
            {collection.title}
          </Link>
        </li>
        <li className="flex items-center min-w-0">
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 mx-2 sm:mx-3 text-gray-400 shrink-0" />
          <span
            aria-current="page"
            className="text-brand-black font-semibold truncate"
          >
            {productName}
          </span>
        </li>
      </ol>
    </motion.nav>
  );
}
