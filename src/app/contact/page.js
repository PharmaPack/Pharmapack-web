import ContactForm from "../components/ContactForm";

export const metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us",
  description:
    "Contact Pharmapack Pharmaceutical Industries in 6th of October City, Egypt, about toll manufacturing, private label products and partnerships.",
};

export default function ContactPage() {
  return <ContactForm />;
}
