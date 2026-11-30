"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
    href: string;
    children: React.ReactNode;
};

// Returns true if the current pathname matches the href
function isActivePath(pathname: string, href: string): boolean {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
}

export default function NavLink({ href, children }: NavLinkProps) {
    const pathname = usePathname();
    const isActive = isActivePath(pathname, href);

    return (
        <Link
            href={href}
            aria-current={isActive ? "page" : undefined}
            className="border-b-2 border-transparent aria-[current=page]:border-accent"
        >
            {children}
        </Link>
    );
}
