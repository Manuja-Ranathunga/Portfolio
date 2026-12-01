"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLinks({ items }: { items: { label: string; href: string }[] }) {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-5 sm:gap-7">
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="text-[1.05rem] text-muted decoration-tea decoration-[1.5px] underline-offset-[0.35em] transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline"
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
