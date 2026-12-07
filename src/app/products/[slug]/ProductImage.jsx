"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { fadeUp } from "@/lib/motion";

// A fixed 4:3 frame keeps the layout stable whatever the photo's shape.
export default function ProductImage({ product }) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      variants={fadeUp}
      className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm"
    >
      {failed ? (
        <div className="flex h-full flex-col items-center justify-center text-brand-gray">
          <ImageOff strokeWidth={1} className="w-16 h-16 mb-4 text-gray-400" />
          <p className="text-sm font-medium">{product.name}</p>
          <p className="text-xs mt-1">Image not available</p>
        </div>
      ) : (
        // Multiply blends the photos' white backgrounds into the gray frame.
        <Image
          src={`/products/index-products/${product.indexImage}`}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          onError={() => setFailed(true)}
          className="object-contain p-6 sm:p-8 mix-blend-multiply"
        />
      )}
    </motion.div>
  );
}
