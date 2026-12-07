import {
  Bandage,
  Droplet,
  Droplets,
  Heart,
  Package,
  Shield,
  TestTube,
  User,
  Waves,
} from "lucide-react";

export const productionContent = {
  label: "Production Lines",
  title: "Built for",
  highlight: "Scale",
  subtitle:
    "Nine GMP-compliant lines across two facilities totaling 10,800 square meters, from purified water to hydrogel patches.",
  productionLines: [
    {
      id: 1,
      title: "Purified Water Production Line",
      description:
        "Pharmaceutical-grade purified water used for antibiotic dissolution and baby formulations.",
      icon: Droplets,
      features: ["Pharmaceutical Grade", "Baby Safe", "99.9% Pure"],
    },
    {
      id: 2,
      title: "Alcohol Swabs Production Line",
      description:
        "Individually packed sterile swabs for medical, first-aid, and personal hygiene use, ensuring maximum cleanliness and safety.",
      icon: Droplet,
      features: ["Sterile Packaging", "Medical Grade", "Convenient & Safe"],
    },
    {
      id: 3,
      title: "Face Masks Production Line",
      description:
        "High-quality disposable face masks designed for medical use and personal protection with superior filtration and comfort.",
      icon: Shield,
      features: ["High Filtration", "Comfort Fit", "Medical & Personal Use"],
    },
    {
      id: 4,
      title: "Wet Wipes Production Line",
      description:
        "Wide range of wipes in multiple sizes (single to 160 wipes) and specialized formulations such as makeup remover, anti-acne, anti-aging, mosquito repellent, nail polish remover, alcohol wipes, and more.",
      icon: Package,
      features: ["Up to 160 Wipes", "Multi-Purpose", "Specialized Formula"],
    },
    {
      id: 5,
      title: "Hydrogel Patches Production Line",
      description:
        "Specialized healthcare and skincare patches: baby fever cooling patches, pain-relieving patches (cold & hot), period pain-relieving patches, and under-eye patches with targeted skin benefits.",
      icon: Heart,
      features: ["Healthcare Grade", "Pain Relief", "Targeted Care"],
    },
    {
      id: 6,
      title: "Face Sheet Mask Production Line",
      description:
        "High-quality sheet masks infused with various formulations for hydration, brightening, anti-aging, and soothing & calming care, plus customized solutions for skincare brands.",
      icon: User,
      features: ["Anti-Aging", "Custom Solutions", "Hydrating & Brightening"],
    },
    {
      id: 7,
      title: "Semi-Solid Production Line",
      description:
        "Advanced production of semi-solid formulations, including lubricant gels (medical & personal care uses) and creams and ointments (cosmetic & healthcare applications).",
      icon: TestTube,
      features: ["Precision Blending", "Uniform Mixing", "Safe Formula"],
    },
    {
      id: 8,
      title: "Hypertonic Saline Production Line",
      description:
        "Natural sea salt water designed for medical and cosmetic applications.",
      icon: Waves,
      features: ["Natural Source", "Medical Use", "Cosmetic Grade"],
    },
    {
      id: 9,
      title: "Paraffin Gauze Dressing Production Line",
      description:
        "Sterile paraffin gauze dressings designed for wound care and burn treatment, maintaining a moist healing environment and allowing easy removal with minimal pain or tissue damage.",
      icon: Bandage,
      features: ["Moist Healing", "Pain-Free Removal", "Burn & Wound Care"],
    },
  ],
};
