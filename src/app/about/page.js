import WhoWeAreSection from "../sections/WhoWeAreSection";
import OurProcess from "../sections/OurProcess";
import VisionMissionSection from "../sections/VisionMissionSection";
import DistributionChannelsSection from "../sections/DistributionChannelsSection";
import CertificatesSection from "../sections/CertificatesSection";

export const metadata = {
  alternates: { canonical: "/about" },
  title: "About Us",
  description:
    "Toll manufacturing and private label partner since 2003, with GMP-compliant production lines and ISO 9001, ISO 14001, ISO 13485, GMP and CE certifications.",
};

export default function AboutPage() {
  return (
    <>
      <WhoWeAreSection />
      <OurProcess />
      <VisionMissionSection />
      <DistributionChannelsSection />
      <CertificatesSection />
    </>
  );
}
