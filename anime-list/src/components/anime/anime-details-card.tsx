import type { AnimeDetails } from "@/src/types/types";
import { formatAnimeFormat, formatSeason, formatStatus } from "@/src/lib/anilist/format";

type AnimeDetailsCardProps = {
    anime: AnimeDetails;
    className?: string;
};

export default function AnimeDetailsCard({ anime, className }: AnimeDetailsCardProps) {
    const format = formatAnimeFormat(anime.format);
    const episodes = anime.episodes ?? 0;
    const duration = `${anime.duration ?? 0} min`;
    const status = formatStatus(anime.status);
    const season = formatSeason(anime.season, anime.seasonYear);
    const studios = `${anime.studios.nodes.map((studio) => studio.name).join(", ")}`;

    return (
        <aside className={`h-fit rounded-card border border-line bg-surface p-4 ${className}`}>
            <h2 className="font-semibold mb-4">Details</h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                <dt className="text-fg-muted">Format</dt>
                <dd className="text-right font-medium">{format}</dd>
                <dt className="text-fg-muted">Episodes</dt>
                <dd className="text-right font-medium">{episodes}</dd>
                <dt className="text-fg-muted">Duration</dt>
                <dd className="text-right font-medium">{duration}</dd>
                <dt className="text-fg-muted">Status</dt>
                <dd className="text-right font-medium">{status}</dd>
                <dt className="text-fg-muted">Season</dt>
                <dd className="text-right font-medium">{season}</dd>
                <dt className="text-fg-muted">
                    {anime.studios.nodes.length > 1 ? "Studios" : "Studio"}
                </dt>
                <dd className="text-right font-medium">{studios}</dd>
            </dl>
        </aside>
    );
}
