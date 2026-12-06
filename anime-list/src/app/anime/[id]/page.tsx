// src/app/anime/[id]/page.tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getAnimeById, getRelatedAnime } from "@/src/lib/anilist/anime";
import AnimeHero from "../../../components/anime/anime-hero";
import AnimeInfo from "@/src/components/anime/anime-info";
import AnimeGrid from "@/src/components/anime/anime-grid";

type AnimePageProps = {
    params: Promise<{ id: string }>;
};

async function AnimeDetails({ params }: AnimePageProps) {
    const { id } = await params;
    const animeId = Number(id);

    if (!Number.isInteger(animeId) || animeId <= 0) {
        notFound();
    }

    const anime = await getAnimeById(animeId);

    if (!anime) {
        notFound();
    }

    return (
        <>
            <AnimeHero anime={anime} />
            <AnimeInfo anime={anime} />
            <div className="mt-4 flex flex-col gap-2">
                <h2 className="font-semibold text-xl">Related</h2>
                <AnimeGrid animeList={getRelatedAnime(anime)} />
            </div>
        </>
    );
}

export default async function AnimePage({ params }: AnimePageProps) {
    return (
        <Suspense fallback={<p className="text-fg-muted">Loading anime details...</p>}>
            <AnimeDetails params={params} />
        </Suspense>
    );
}
