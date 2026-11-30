import Link from "next/link";
import NavLink from "./nav-link";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-line bg-base/80 backdrop-blur">
            <div className="max-w-7xl mx-auto flex items-center justify between gap-12 px-4 py-3">
                <Link href="/">
                    <p className="text-2xl">
                        Anime<span className="text-accent">List</span>
                    </p>
                </Link>

                <nav>
                    <ul className="flex items-center gap-4">
                        <li key="/">
                            <NavLink href="/">Discover</NavLink>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
