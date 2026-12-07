import { Compass, Cog, FileText, PackageCheck, Search } from "lucide-react";

export const processContent = {
  subtitle:
    "A clear, five-step path from your first brief to products on the shelf.",
  processSteps: [
    {
      title: "Discovery",
      description:
        "A detailed review of your needs, target market and business goals, so the project starts from a clear brief.",
      icon: Search,
    },
    {
      title: "Strategy",
      description:
        "Development of the formulation and a clear plan for production and launch, aligned with your brand's vision.",
      icon: Compass,
    },
    {
      title: "Product Registration",
      description:
        "Preparing all required documentation and supporting you through registration with the relevant authorities, up to market launch.",
      icon: FileText,
    },
    {
      title: "Manufacturing",
      description:
        "Production on 9 GMP-compliant lines across two facilities, with rigorous quality assurance on every batch.",
      icon: Cog,
    },
    {
      title: "Delivery",
      description:
        "Custom packaging, compliance support and shipping to your market, with ongoing optimization after launch.",
      icon: PackageCheck,
    },
  ],
};
