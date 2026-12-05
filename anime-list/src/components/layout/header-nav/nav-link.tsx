"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, use } from "react";

type NavLinkProps = {
    href: string;
    children: React.ReactNode;
};

// Returns true if the current pathname matches the href
function isActivePath(pathname: string, href: string): boolean {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
}

function PreSuspenseNavLink({ href, children, isActive }: NavLinkProps & { isActive: boolean }) {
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

function PostSuspenseNavLink({ href, children }: NavLinkProps) {
    const pathname = usePathname();
    return (
        <PreSuspenseNavLink href={href} isActive={isActivePath(pathname, href)}>
            {children}
        </PreSuspenseNavLink>
    );
}

export default function NavLink({ href, children }: NavLinkProps) {
    return (
        <Suspense
            fallback={
                <PreSuspenseNavLink href={href} isActive={false}>
                    {children}
                </PreSuspenseNavLink>
            }
        >
            <PostSuspenseNavLink href={href}>{children}</PostSuspenseNavLink>
        </Suspense>
    );
}
