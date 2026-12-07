import Image from "next/image";
import { Copyright } from "lucide-react";
import footerData from "@/data/footer-data";
import FooterColumn from "./FooterColumn";

// Brand icons drawn to match lucide's outline style (24px grid, 2px round
// strokes), because lucide-react no longer ships brand logos.
const iconProps = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const SOCIAL_ICONS = {
  Facebook: (props) => (
    <svg {...iconProps} {...props}>
      <path d="M17 3h-3a5 5 0 0 0-5 5v2H6.5v4H9v7h4v-7h3l.5-4H13V8a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  Instagram: (props) => (
    <svg {...iconProps} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  ),
};

export function Footer() {
  const { columns, social, production, copyright } = footerData;

  return (
    <footer className="pt-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-center mb-10 lg:mb-12">
          <Image
            src="/logos/pharmapack-logo.png"
            alt="Pharmapack Pharmaceutical Industries"
            width={2397}
            height={180}
            sizes="(max-width: 512px) 100vw, 448px"
            className="w-full max-w-md h-auto"
          />
        </div>

        {/* On small screens the contact column comes first. */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12 mb-10 lg:mb-12">
          {columns.map((column) => (
            <FooterColumn
              key={column.title}
              {...column}
              className={
                column.title === "Contact Us" ? "-order-1 lg:order-none" : ""
              }
            />
          ))}
        </div>
      </div>

      {/* A strip in the logo sphere's deep red anchors the bottom of every page. */}
      <div className="bg-brand-red-dark text-white">
        <div className="max-w-7xl mx-auto px-6 py-6">
          {/* Three equal columns, so the credit sits at the exact center. */}
          <div className="flex flex-col items-center gap-4 md:grid md:grid-cols-3">
            <div className="flex gap-4 md:justify-self-start">
              {social.map(({ name, href }) => {
                const Icon = SOCIAL_ICONS[name];
                return (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Pharmapack on ${name}`}
                    className="group relative flex h-11 w-11 items-center justify-center"
                  >
                    <span className="absolute inset-0 rounded-full bg-white scale-0 transition-transform duration-300 ease-out group-hover:scale-100" />
                    <Icon className="relative text-white transition-colors duration-300 group-hover:text-brand-red" />
                  </a>
                );
              })}
            </div>

            <a
              href={production.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-white/90 transition-colors duration-300 hover:text-white md:justify-self-center"
            >
              {production.name}
            </a>

            <p className="flex items-center gap-1 text-sm font-medium text-white/75 md:justify-self-end">
              <Copyright className="h-3.5 w-3.5" />
              <span className="sr-only">Copyright</span>
              {copyright}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
