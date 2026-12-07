import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { allProducts, collectionsData, slugify } from "@/data/products-data";
import { COMPANY_NAME, SITE_URL, siteOpenGraph } from "@/data/company";
import ProductDetailClient from "./ProductDetailClient";

const PRODUCTS_DIR = path.join(process.cwd(), "public", "products");

// Returns the public URLs of "<prefix>-<n>.<ext>" images in a folder, sorted by n.
// Matching is case-insensitive, but the URL keeps the file's real casing so it
// also works on case-sensitive hosts.
function findImages(folder, prefix) {
  const pattern = new RegExp(`^${prefix}-(\\d+)\\.(jpe?g|png|webp)$`, "i");
  return fs
    .readdirSync(path.join(PRODUCTS_DIR, folder))
    .map((file) => ({ file, match: file.match(pattern) }))
    .filter(({ match }) => match)
    .sort((a, b) => Number(a.match[1]) - Number(b.match[1]))
    .map(({ file }) => `/products/${folder}/${file}`);
}

// Gallery photos are found by file name, so adding one needs no data change:
// pharmapack-<slug>-<n> and privatelabeling-<slug>-<client>-<n>. Slugs only
// contain [a-z0-9-], so they are safe inside the RegExp above.
function getGallery(product) {
  return {
    pharmapack: findImages("pharmapack-products", `pharmapack-${product.slug}`),
    privateLabeling: Object.fromEntries(
      (product.privateLabeling ?? []).map(({ clientName }) => [
        clientName,
        findImages(
          "clients-products",
          `privatelabeling-${product.slug}-${slugify(clientName)}`,
        ),
      ]),
    ),
  };
}

// Some products only have short feature lines (e.g. "Non-sticky"), which make
// weak search snippets, so those get a sentence built from all the features.
function describe(product) {
  const overview = product.features?.[1] ?? "";
  if (overview.length >= 60) return overview;
  return `${product.name} manufactured by ${COMPANY_NAME} in Egypt. ${product.features.join(". ")}.`;
}

export function generateStaticParams() {
  return allProducts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) return {};

  return {
    title: product.name,
    description: describe(product),
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      ...siteOpenGraph,
      images: [`/products/index-products/${product.indexImage}`],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) notFound();

  const collection = collectionsData.find((c) => c.products.includes(product));
  const collectionId = slugify(collection.title);

  // Lets search engines show "Products > Collection > Product" in results.
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ["Products", "/products"],
      [collection.title, `/products?collection=${collectionId}`],
      [product.name, `/products/${product.slug}`],
    ].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };

  return (
    <div className="min-h-screen bg-white mt-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <ProductDetailClient
          product={product}
          collection={{ id: collectionId, title: collection.title }}
          gallery={getGallery(product)}
        />
      </div>
    </div>
  );
}
