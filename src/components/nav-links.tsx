"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

/** The desktop menu, with the page you are on underlined. */
export function NavLinks({ items }: { items: readonly Item[] }) {
  const pathname = usePathname();
  return <Links items={items} current={pathname} />;
}

/** Same menu with nothing marked, shown for the instant before the address is known. */
export function Links({
  items,
  current,
}: {
  items: readonly Item[];
  current?: string;
}) {
  return (
    <>
      {items.map((item) => {
        const active =
          current === item.href || current?.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className="nav-link font-semibold text-body hover:text-link aria-[current=page]:text-link"
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}
