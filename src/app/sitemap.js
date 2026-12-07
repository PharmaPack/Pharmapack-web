import { SITE_URL } from "@/data/company";
import { allProducts } from "@/data/products-data";

// Served at /sitemap.xml so search engines can find every page.
export default function sitemap() {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/products", priority: 0.9 },
    { path: "/contact", priority: 0.8 },
  ];
  const products = allProducts.map((product) => ({
    path: `/products/${product.slug}`,
    priority: 0.7,
  }));

  return [...pages, ...products].map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
