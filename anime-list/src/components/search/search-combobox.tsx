"use client";

import { useState, useEffect } from "react";
import { AnimeCardData } from "@/src/types/types";
import { formatAnimeTitle } from "@/src/lib/anilist/format";
import Image from "next/image";
import { useRouter } from "next/navigation";

type Status = "idle" | "loading" | "success" | "error";

export default function SearchComboBox() {
    const router = useRouter();

    const [query, setQuery] = useState("");
    const [results, setResults] = useState<AnimeCardData[]>([]);
    const [status, setStatus] = useState<Status>("idle");
    const [isOpen, setIsOpen] = useState(false);

    const trimmedQuery = query.trim();
    const isQueryLongEnough = trimmedQuery.length >= 2;
    const showDropdown = isOpen && isQueryLongEnough && status !== "idle";

    useEffect(() => {
        if (!isQueryLongEnough) return;

        const controller = new AbortController();

        const timeout = setTimeout(async () => {
            setStatus("loading");

            try {
                const response = await fetch(`/api/search?q=${encodeURIComponent(trimmedQuery)}`);

                if (!response.ok) {
                    throw new Error("Search failed");
                }

                const data: { results: AnimeCardData[] } = await response.json();
                setResults(data.results);
                setStatus("success");
            } catch {
                setResults([]);
                setStatus("error");
            }
        }, 300);

        return () => {
            clearTimeout(timeout);
            controller.abort();
        };
    }, [trimmedQuery, isQueryLongEnough]);

    function selectAnimeComboBox(anime: AnimeCardData) {
        setIsOpen(false);
        setQuery("");
        router.push(`/anime/${anime.id}`);
    }

    return (
        <div className={"relative mt-6 w-full max-w-3xl"}>
            <input
                id="search-box"
                type="search"
                value={query}
                onChange={(event) => {
                    setQuery(event.target.value);
                    setIsOpen(true);
                }}
                onFocus={(event) => {
                    setIsOpen(true);
                }}
                placeholder="e.g. Naruto"
                className="min-h-12 w-full rounded-card border border-line-strong bg-surface px-4 py-2 text-sm placeholder:text-fg-muted focus-visible:border-accent focus-visible:outline-none"
            />

            {showDropdown && (
                <div className="absolute top-full text-left rounded-card border border-line bg-surface inset-x-0 z-40">
                    {status === "loading" && (
                        <p className="px-4 py-3 text-sm text-fg-muted">Loading...</p>
                    )}

                    {status === "error" && (
                        <p className="px-4 py-3 text-sm text-fg-muted">
                            Error when loading try again.
                        </p>
                    )}

                    {status === "success" && results.length == 0 && (
                        <p className="px-4 py-3 text-sm text-fg-muted">No anime found.</p>
                    )}

                    {status === "success" && results.length > 0 && (
                        <ul className="overflow-y-auto max-h-96 py-1">
                            {results.map((result) => {
                                return (
                                    <li
                                        key={result.id}
                                        className="flex min-h-11 cursor-pointer items-center gap-3 px-3 py-2 border-b border-line"
                                        onClick={(event) => selectAnimeComboBox(result)}
                                    >
                                        <div className="h-14 w-10 relative shrink-0 overflow-hidden rounded-md">
                                            <Image
                                                src={result.coverImage.large}
                                                alt=""
                                                fill
                                                sizes="40px"
                                                className="object-cover"
                                            ></Image>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium truncate">
                                                {formatAnimeTitle(result.title)}
                                            </p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            )}
        </div>
    );
}
