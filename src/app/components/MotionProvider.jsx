"use client";

import { MotionConfig } from "framer-motion";
import { EASE } from "@/lib/motion";

// Site-wide animation defaults. reducedMotion="user" turns off transform
// animations for visitors who enabled "reduce motion" in their OS.
export default function MotionProvider({ children }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.6, ease: EASE }}
    >
      {children}
    </MotionConfig>
  );
}
