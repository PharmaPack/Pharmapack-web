import ProductsSection from "../sections/ProductsSection";

export const metadata = {
  alternates: { canonical: "/products" },
  title: "Products",
  description:
    "Medical, pharmaceutical, hydrogel patch and personal care products manufactured by Pharmapack, available under the Pharmapack brand or as private label.",
};

// Rendered per request, so the ?collection= filter is already applied in the
// server HTML.
export const dynamic = "force-dynamic";

export default function ProductsPage() {
  return <ProductsSection />;
}
