import AnimeCard from "./anime-card";
import type { AnimeCardData } from "@/src/types/types";

type AnimeGridProps = {
    animeList: AnimeCardData[];
};

export default function AnimeGrid({ animeList }: AnimeGridProps) {
    if (animeList.length === 0) {
        return <p className="text-fg-muted">No anime found.</p>;
    }

    return (
        <ul className="grid grid-cols-3 gap-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
            {animeList.map((anime) => (
                // Only show 6 card on mobile, 12 on everything else
                <li key={anime.id} className="max-md:nth-[n+7]:hidden">
                    <AnimeCard anime={anime} />
                </li>
            ))}
        </ul>
    );
}
