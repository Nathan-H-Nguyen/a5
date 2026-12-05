import Image from "next/image";
import type { AnimeDetails } from "@/src/types/types";
import { formatAnimeFormat, formatAnimeTitle, formatStatus } from "@/src/lib/anilist/format";
import AnimeBadge from "./anime-badge";
import AnimePill from "./anime-pill";

type AnimeHeroProps = {
    anime: AnimeDetails;
};

export default function AnimeHero({ anime }: AnimeHeroProps) {
    const format = formatAnimeFormat(anime.format);
    const status = formatStatus(anime.status);

    return (
        <section className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-end sm:text-left">
            <div
                className="relative aspect-2/3 w-36 shrink-0 overflow-hidden rounded-card sm:w-44 lg:w-52"
                style={{ backgroundColor: anime.coverImage.color }}
            >
                <Image
                    src={anime.coverImage.large}
                    alt=""
                    loading="eager"
                    fill
                    sizes="(min-width: 1280px) 200px, (min-width: 1024px) 17vw, (min-width: 768px) 25vw, 33vw"
                    className="object-cover"
                />
            </div>

            <div className="min-w-0 flex flex-col items-center gap-3 sm:items-start">
                <div className="flex flex-col gap-1">
                    <h1 className="text-xl font-bold sm:text-2xl lg:text-3xl">
                        {anime.title.english}
                    </h1>
                    <h2 className="text-fg-muted">{anime.title.romaji}</h2>
                </div>

                <div className="flex flex-row gap-3">
                    <AnimeBadge
                        text={`${anime.averageScore ? anime.averageScore.toString() + "%" : "N/A"}`}
                    />
                    <AnimeBadge text={format} />
                    <AnimeBadge text={`${anime.episodes ?? 0} Eps`} />
                    <AnimeBadge text={status} />
                </div>
            </div>
        </section>
    );
}
