import HeroBanner from "./sections/HeroBanner";
import PharmapackServices from "./sections/PharmapackServices";
import ProductionLines from "./sections/ProductionLines";
import IntroSection from "./sections/IntroSection";
import ClientsSection from "./sections/ClientsSection";
import { organizationJsonLd } from "@/data/company";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <HeroBanner />
      <IntroSection />
      <ProductionLines />
      <PharmapackServices />
      <ClientsSection />
    </>
  );
}
