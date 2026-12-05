import type { AnimeDetails } from "@/src/types/types";
import { formatAnimeFormat, formatStatus } from "@/src/lib/anilist/format";
import AnimePill from "./anime-pill";
import AnimeDetailsCard from "./anime-details-card";

type AnimeInfoProps = {
    anime: AnimeDetails;
};

export default function AnimeInfo({ anime }: AnimeInfoProps) {
    const format = formatAnimeFormat(anime.format);
    const status = formatStatus(anime.status);

    return (
        <section className="mt-4 gap-4 grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-x-8">
            <div className="flex flex-wrap items-center gap-2 max-sm:justify-center lg:col-start-1">
                {anime.genres.map((genre) => (
                    <AnimePill key={genre} text={genre} />
                ))}
            </div>

            <AnimeDetailsCard
                anime={anime}
                className="lg:col-start-2 lg:row-span-2 lg:row-start-1"
            />

            <p
                className="max-w-prose leading-relaxed text-fg-muted lg:col-start-1"
                dangerouslySetInnerHTML={{ __html: anime.description }}
            />
        </section>
    );
}
