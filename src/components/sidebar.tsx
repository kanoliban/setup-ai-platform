"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useBusiness } from "@/components/business-provider";

const NAV_LINKS = [
  { href: "/", label: "Services" },
  { href: "/book", label: "Book Repair" },
  { href: "/process", label: "Process" },
  { href: "/locations", label: "Locations" },
  { href: "/support", label: "Support" },
];

export function Sidebar() {
  const pathname = usePathname();
  const business = useBusiness();

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-dvh w-60 flex-col border-r border-border-subtle bg-base px-6 py-10">
      <Link href="/" className="flex items-center gap-3 text-xl font-medium tracking-wide">
        <span className="size-4 rounded-sm bg-text-primary" />
        {business.name.toUpperCase()}
      </Link>

      <nav className="mt-16 flex flex-1 flex-col gap-6">
        {NAV_LINKS.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors",
                isActive ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-3 border-t border-border-subtle pt-6 text-text-secondary">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        <span className="text-sm font-medium">Cart (0)</span>
      </div>
    </aside>
  );
}
