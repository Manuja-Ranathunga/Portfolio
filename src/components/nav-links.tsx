"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLinks({ items }: { items: { label: string; href: string }[] }) {
  const pathname = usePathname();

  return (
    <ul className="flex items-center">
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="rounded-md px-2.5 py-2 text-sm font-medium text-muted transition-colors hover:text-ink sm:px-3 aria-[current=page]:text-accent"
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
