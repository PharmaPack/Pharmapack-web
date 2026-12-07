import { FOUNDED_YEAR, SOCIAL_LINKS } from "./company";
import { allProducts } from "./products-data";

const footerData = {
  columns: [
    {
      title: "Home",
      links: [
        { name: "Welcome", href: "/" },
        { name: "Certificates", href: "/about#certificates" },
      ],
    },
    {
      title: "About Us",
      links: [
        { name: "About Pharmapack", href: "/about" },
        { name: "Vision & Mission", href: "/about#vision-mission" },
        { name: "Distribution Channels", href: "/about#distribution-channels" },
      ],
    },
    {
      title: "Products",
      links: allProducts.map((product) => ({
        name: product.name,
        href: `/products/${product.slug}`,
      })),
    },
    {
      title: "Contact Us",
      links: [
        { name: "Address", href: "/contact#address" },
        { name: "Send Message", href: "/contact" },
        { name: "Our Location Map", href: "/contact#location-map" },
      ],
    },
  ],
  social: SOCIAL_LINKS,
  production: {
    name: "Soft Solutions Production",
    href: "https://www.instagram.com/softsolutions.eg/",
  },
  copyright: `${FOUNDED_YEAR} Pharmapack. All rights reserved.`,
};

export default footerData;
