import Image from "next/image";
import Link from "next/link";
import { formatAnimeTitle, formatAnimeFormat } from "@/src/lib/anilist/format";
import type { AnimeCardData } from "@/src/types/types";
import AnimeCardBadge from "./anime-card-badge";

type AnimeCardProps = {
    anime: AnimeCardData;
};

export default function AnimeCard({ anime }: AnimeCardProps) {
    const title = formatAnimeTitle(anime.title);
    const format = formatAnimeFormat(anime.format);

    return (
        <Link href={`/anime/${anime.id}`} className="group flex flex-col gap-2 rounded-card">
            <div
                className="relative aspect-2/3 overflow-hidden rounded-card"
                style={{ backgroundColor: anime.coverImage.color }}
            >
                <Image
                    src={anime.coverImage.large}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 200px, (min-width: 1024px) 17vw, (min-width: 768px) 25vw, 33vw"
                    className="object-cover"
                />

                <div className="absolute inset-x-2 bottom-2 hidden items-end justify-between gap-1 sm:flex">
                    {format ? <AnimeCardBadge text={format} /> : <span />}

                    {anime.averageScore !== null && (
                        <AnimeCardBadge text={`${anime.averageScore}%`} />
                    )}
                </div>
            </div>
            <h3 className="line-clamp-2 text-xs sm:text-sm group-hover:text-accent transition-colors">
                {title}
            </h3>
        </Link>
    );
}
