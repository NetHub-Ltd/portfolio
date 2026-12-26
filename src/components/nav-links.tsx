"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";

export interface NavItem {
  label: string;
  href: string;
}

type NavLinksProps = {
  items: NavItem[];
  mobile?: boolean;
};

export function NavLinks({ items, mobile = false }: NavLinksProps) {
  const pathname = usePathname();

  const closeMobileMenu = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.closest("details")?.removeAttribute("open");
  };

  return (
    <>
      {items.map((item) => {
        const active =
          item.href === "/work/"
            ? pathname.startsWith("/work/")
            : pathname === item.href;
        const base = mobile
          ? "rounded-xl px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
          : "text-sm font-semibold text-muted transition-colors hover:text-ink";
        const state = active
          ? mobile
            ? " bg-canvas font-bold underline decoration-accent underline-offset-4"
            : " text-ink underline decoration-accent underline-offset-8"
          : "";

        return (
          <a
            aria-current={active ? "page" : undefined}
            className={`${base}${state}`}
            href={item.href}
            key={item.href}
            onClick={mobile ? closeMobileMenu : undefined}
          >
            {item.label}
          </a>
        );
      })}
    </>
  );
}
