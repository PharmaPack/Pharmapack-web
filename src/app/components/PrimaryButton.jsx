import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const baseClass =
  "group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-brand-red-dark px-8 py-4 text-lg font-medium text-white transition-transform duration-300 motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";

// Main call-to-action button, shaded like the logo's sphere (light at the
// top-left, deep red at the bottom-right). On hover it settles to the solid
// sphere shadow. Renders a link when given `href`.
export default function PrimaryButton({
  href,
  children,
  className = "",
  ...props
}) {
  const content = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-brand-red-light via-brand-red to-brand-red-dark transition-opacity duration-300 group-hover:opacity-0 group-disabled:opacity-100"
      />
      <span className="relative inline-flex items-center gap-3">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${baseClass} ${className}`} {...props}>
        {content}
      </Link>
    );
  }
  return (
    <button className={`${baseClass} ${className}`} {...props}>
      {content}
    </button>
  );
}

// The arrow used by every call to action. It nudges toward the corner on
// hover, unless the visitor prefers reduced motion. Needs a `group` parent.
export function CtaArrow({ className = "h-5 w-5" }) {
  return (
    <ArrowUpRight
      className={`${className} transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5`}
    />
  );
}
