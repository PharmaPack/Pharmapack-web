"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";

const VISIBLE_LINKS = 3;

// A titled list of footer links. Long lists show the first few links and a
// "+N More" toggle for the rest.
export default function FooterColumn({ title, links, className = "" }) {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = links.length - VISIBLE_LINKS;
  const visibleLinks =
    expanded || hiddenCount <= 0 ? links : links.slice(0, VISIBLE_LINKS);

  return (
    <div className={`space-y-4 text-center ${className}`}>
      <h2 className="text-lg lg:text-xl font-bold text-brand-black">{title}</h2>
      <ul className="space-y-3 text-sm">
        {visibleLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block py-1 text-brand-gray transition-colors duration-300 hover:text-brand-red"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mx-auto flex items-center gap-1 text-sm font-medium text-brand-red transition-colors duration-300 hover:text-brand-red-dark"
        >
          {expanded ? "Show Less" : `+${hiddenCount} More`}
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      )}
    </div>
  );
}
