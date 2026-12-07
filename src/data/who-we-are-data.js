import {
  Award,
  Building2,
  FileCheck,
  Globe,
  Shield,
  ShieldCheck,
  Store,
  Truck,
  Users,
} from "lucide-react";
import { FOUNDED_YEAR, yearsSinceFounded } from "./company";

export const whoWeAreContent = {
  descriptionParagraphs: [
    `Established in ${FOUNDED_YEAR} in the First Industrial Zone, 6th of October City, Giza, Egypt, Pharmapack Pharmaceutical Industries has provided toll manufacturing and private label services for over ${yearsSinceFounded()} years, specializing in pharmaceutical, cosmeceutical, and healthcare product development.`,
    "We partner with over <strong>100 brands</strong> across the Middle East, Africa, and beyond, turning their product ideas into market-ready goods through our expertise in R&D, formulation, manufacturing, and packaging.",
    "Our <strong>100% GMP-compliant production lines</strong> and certifications (ISO 9001:2015, ISO 14001:2015, ISO 13485:2016, GMP, CE) ensure we deliver safe, effective, and high-quality products to global markets. With two manufacturing facilities covering a total of 10,800 square meters and 9 production lines, we aim to expand to over 12 lines by 2027.",
  ],
  stats: [
    {
      number: `${yearsSinceFounded()}+`,
      label: "Years of Experience",
    },
    {
      number: "10+",
      label: "Countries Served",
    },
    {
      number: "100+",
      label: "Trusted Brands",
    },
    {
      number: "20M+",
      label: "Wipes per Year",
    },
    {
      number: "5M+",
      label: "Patches & Masks per Year",
    },
    {
      number: "35M+",
      label: "Purified Water Sachets per Year",
    },
  ],
  coreValues: [
    {
      title: "Innovation",
      description:
        "Developing over 3,000 unique formulations for our partners' products",
      icon: Award,
    },
    {
      title: "Quality",
      description:
        "Meeting pharmaceutical-grade standards with 100% GMP-compliant production",
      icon: Shield,
    },
    {
      title: "Partnership",
      description:
        "Building trusted relationships with over 100 brands through collaboration",
      icon: Users,
    },
    {
      title: "Global Reach",
      description:
        "Supplying high-quality products to more than 10 countries worldwide",
      icon: Globe,
    },
  ],

  distributionChannels: [
    {
      name: "Ibnsina Pharma",
      description:
        "Leading pharmaceutical distribution network serving major markets across Egypt and the MENA region with comprehensive logistics solutions.",
      icon: Truck,
      regions: ["Egypt", "MENA", "North Africa"],
    },
    {
      name: "PharmaOverseas",
      description:
        "Specialized healthcare product distribution focusing on pharmaceutical and cosmeceutical products with nationwide coverage.",
      icon: Building2,
      regions: ["Nationwide", "Urban Centers", "Healthcare Facilities"],
    },
    {
      name: "Local Store Networks",
      description:
        "Extensive retail presence through local pharmacies and stores across the Delta, Alexandria, and Upper Egypt regions.",
      icon: Store,
      regions: ["Delta", "Alexandria", "Upper Egypt", "Local Markets"],
    },
  ],

  certificates: {
    subtitle:
      "Our quality, environmental and medical device management systems are certified to international standards. Each certificate is available to view below.",
    certifications: [
      {
        name: "ISO 9001:2015",
        description:
          "International standard for Quality Management Systems, ensuring consistent product quality and customer satisfaction through a systematic approach to quality control.",
        icon: FileCheck,
        year: "2015",
        file: "/PHARMAPACK PHARMACEUTICAL INDUSTRIES_9001.pdf",
      },
      {
        name: "ISO 14001:2015",
        description:
          "Environmental Management Systems certification, emphasizing our responsibility to minimize environmental impact and promote sustainability throughout our manufacturing processes.",
        icon: ShieldCheck,
        year: "2015",
        file: "/PHARMAPACK PHARMACEUTICAL INDUSTRIES_14001.pdf",
      },
      {
        name: "ISO 13485:2016",
        description:
          "Specifies requirements for a quality management system for medical devices and related services, ensuring safety, regulatory compliance, and performance reliability.",
        icon: FileCheck,
        year: "2016",
        file: "/ISO 13485 24.pdf",
      },
      {
        name: "GMP Certification",
        description:
          "Good Manufacturing Practice certification ensuring pharmaceutical products are consistently produced and controlled according to quality standards.",
        icon: Award,
        year: "Current",
        file: "/PHARMAPACK PHARMACEUTICAL INDUSTRIES_GMP.pdf",
      },
      {
        name: "CE Marking",
        description:
          "Demonstrates compliance with EU safety, health, and environmental protection standards, allowing our products to be marketed in the European Economic Area.",
        icon: Award,
        year: "2024",
        file: "/CE 24.pdf",
      },
    ],
  },
};
