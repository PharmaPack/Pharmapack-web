"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { EASE } from "@/lib/motion";

const NAV_ITEMS = [
  { name: "About Us", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Contact Us", href: "/contact" },
];

// The official horizontal logo is too wide for small screens, so below `lg`
// the header shows the compact version (mark + name). <picture> makes the
// browser download only the one it shows.
const logoAlt = "Pharmapack Pharmaceutical Industries";
const {
  props: { srcSet: fullLogoSrcSet },
} = getImageProps({
  src: "/logos/pharmapack-logo.png",
  alt: logoAlt,
  width: 2397,
  height: 180,
  sizes: "480px",
  priority: true,
});
const { props: compactLogoProps } = getImageProps({
  src: "/logos/pharmapack-logo-compact.png",
  alt: logoAlt,
  width: 951,
  height: 180,
  sizes: "212px",
  priority: true,
});

const isActive = (href, pathname) =>
  pathname === href || pathname.startsWith(`${href}/`);

const linkClass = (active, onDark) =>
  `rounded-lg border-2 font-medium transition-colors duration-300 ${
    active
      ? "border-brand-red/30 bg-brand-red/10 text-brand-red"
      : onDark
        ? "border-transparent text-white hover:border-white/30 hover:bg-white/10"
        : "border-transparent text-brand-gray hover:border-brand-red/20 hover:bg-brand-red/10 hover:text-brand-red"
  }`;

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // The header is transparent at the top of the page and turns white once the
  // page scrolls. Over the home page's dark hero video, links turn white.
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => setIsMenuOpen(false), [pathname]);

  // While the mobile menu is open: lock page scroll, make the page behind it
  // unreachable by keyboard and screen readers, and close it on Escape.
  useEffect(() => {
    if (!isMenuOpen) return;
    const behind = [
      document.getElementById("main"),
      document.querySelector("footer"),
    ];
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);

    document.body.style.overflow = "hidden";
    behind.forEach((el) => el && (el.inert = true));
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => el && (el.inert = false));
      document.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  const onDark = pathname === "/" && !isScrolled && !isMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-[background-color,box-shadow] duration-300 ${
          isScrolled ? "bg-white shadow-sm" : "bg-transparent"
        }`}
      >
        <div
          className={`flex items-center justify-between px-6 transition-[padding] duration-300 ${
            isScrolled ? "py-3" : "py-5"
          }`}
        >
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0 });
              }
            }}
          >
            <picture>
              <source
                media="(min-width: 1024px)"
                srcSet={fullLogoSrcSet}
                sizes="480px"
              />
              <img
                {...compactLogoProps}
                alt={logoAlt}
                className="h-10 w-auto aspect-[951/180] lg:h-9 lg:aspect-[2397/180]"
              />
            </picture>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-3">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href, pathname);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`block px-4 py-2 text-sm ${linkClass(active, onDark)}`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className={`md:hidden rounded-lg border-2 border-transparent p-1.5 transition-colors duration-300 ${
              onDark
                ? "text-white hover:bg-white/10"
                : "text-brand-gray hover:border-brand-red/20 hover:bg-brand-red/10 hover:text-brand-red"
            }`}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-white px-8 md:hidden"
          >
            <ul className="w-full max-w-sm space-y-6 text-center">
              {NAV_ITEMS.map((item, index) => {
                const active = isActive(item.href, pathname);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.1 + index * 0.05,
                      ease: EASE,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`block px-6 py-4 text-lg ${linkClass(active)}`}
                    >
                      {item.name}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
