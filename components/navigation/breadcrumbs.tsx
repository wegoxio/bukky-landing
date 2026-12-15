import Link from "next/link";

import type { Locale } from "@/lib/i18n";
import type { BreadcrumbItem } from "@/lib/breadcrumbs";

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  lang: Locale;
  className?: string;
};

export function Breadcrumbs({ items, lang, className }: BreadcrumbsProps) {
  if (items.length === 0) {
    return null;
  }

  const label = lang === "es" ? "Migas de pan" : "Breadcrumb";

  return (
    <nav
      aria-label={label}
      className={className ?? "mb-6"}
    >
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.href} className="flex items-center gap-2">
              {index > 0 ? (
                <span aria-hidden="true" className="text-white/22">
                  /
                </span>
              ) : null}
              {isLast ? (
                <span aria-current="page" className="text-white/72">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="text-white/52 transition-colors duration-200 hover:text-white/80"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
