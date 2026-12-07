import { ShieldCheck, Users } from "lucide-react";
import { yearsSinceFounded } from "./company";

export const introContent = {
  label: "Who We Are",
  title: "From Idea",
  highlight: "to Shelf",
  subtitle:
    "We formulate, manufacture and package healthcare and personal care products under your brand or ours.",
  description:
    "For over two decades, Pharmapack has helped brands take products from first formula to finished, registered goods, with R&D, regulatory support and GMP-certified production under one roof.",
  ctaPrimary: "Start Your Project",
  ctaSecondary: "Explore Services",
  // format: "plus" shows 23+, "millions" shows 5M+, "percent" shows 99.9%.
  metrics: [
    {
      value: yearsSinceFounded(),
      format: "plus",
      label: "Years of Experience",
    },
    {
      value: 5000000,
      format: "millions",
      label: "Patches & Masks per Year",
    },
    {
      value: 20000000,
      format: "millions",
      label: "Wipes per Year",
    },
    { value: 10, format: "plus", label: "Countries Served" },
  ],
  achievements: [
    {
      title: "GMP Certified",
      subtitle: "ISO 9001, 14001 and 13485",
      icon: ShieldCheck,
    },
    {
      title: "100+ Brands",
      subtitle: "Across the Middle East and Africa",
      icon: Users,
    },
  ],
};
