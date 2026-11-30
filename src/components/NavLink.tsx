"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Top-bar link with a sliding underline on hover; stays underlined on its own section. */
export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const path = usePathname();
  const active = path === href || path.startsWith(href + "/");
  return (
    <Link href={href} className="nav-link" data-active={active || undefined} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}
