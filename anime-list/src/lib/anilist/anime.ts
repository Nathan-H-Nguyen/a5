import "server-only";
import { cacheLife } from "next/cache";
import { apiFetch } from "../api/api-client";
import type { AnimeCardData } from "@/src/types/types";

type TrendingAnimeResponse = {
    Page: { media: AnimeCardData[] };
};

export async function getTrendingAnime(perPage = 12): Promise<AnimeCardData[]> {
    "use cache";
    cacheLife("hours");

    const data = await apiFetch<TrendingAnimeResponse>(
        `
        query TrendingAnime($perPage: Int) {
            Page(page: 1, perPage: $perPage) {
                media(type: ANIME, sort: TRENDING_DESC, isAdult: false) {
                    id
                    title { romaji english }
                    coverImage { large color }
                    averageScore
                    format
                }
            }
        }
        `,
        { perPage },
    );
    return data.Page.media;
}

export async function getTopRatedAnime(perPage = 12): Promise<AnimeCardData[]> {
    "use cache";
    cacheLife("hours");

    const data = await apiFetch<TrendingAnimeResponse>(
        `
        query TrendingAnime($perPage: Int) {
            Page(page: 1, perPage: $perPage) {
                media(type: ANIME, sort: SCORE_DESC, isAdult: false) {
                    id
                    title { romaji english }
                    coverImage { large color }
                    averageScore
                    format
                }
            }
        }
        `,
        { perPage },
    );
    return data.Page.media;
}
