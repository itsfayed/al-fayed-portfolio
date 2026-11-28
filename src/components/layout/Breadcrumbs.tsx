import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  dark = false,
}: {
  items: BreadcrumbItem[];
  dark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <ChevronRight
                  className={
                    dark
                      ? "h-3 w-3 text-[#8d897e]"
                      : "h-3 w-3 text-[var(--ink-muted)]"
                  }
                  strokeWidth={1.75}
                />
              ) : null}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={
                    dark
                      ? "text-[#b6b1a5] transition-colors hover:text-white"
                      : "text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                  }
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    dark
                      ? "font-medium text-[var(--ivory-on-dark)]"
                      : "font-medium text-[var(--ink)]"
                  }
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
