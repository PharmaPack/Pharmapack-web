"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, PackageSearch } from "lucide-react";
import { fadeUp } from "@/lib/motion";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 pt-20 sm:pt-32">
      <motion.div
        className="text-center max-w-sm sm:max-w-md"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-brand-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <PackageSearch className="w-8 h-8 sm:w-10 sm:h-10 text-brand-red" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-light text-brand-black mb-4">
          Product Not Found
        </h1>
        <p className="text-brand-gray mb-8 leading-relaxed text-sm sm:text-base px-4">
          This product does not exist or may have been removed.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 w-full sm:w-auto px-6 py-3 bg-brand-red text-white rounded-lg font-medium hover:bg-brand-red-dark transition-colors duration-300 justify-center"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Products
        </Link>
      </motion.div>
    </div>
  );
}
