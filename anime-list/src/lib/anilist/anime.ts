import "server-only";
import { cacheLife } from "next/cache";
import { apiFetch } from "../api/api-client";
import type { AnimeCardData, AnimeDetails, AnimeFormat } from "@/src/types/types";
import { ApiError } from "../api/api-client";

type AnimeResponse = {
    Page: { media: AnimeCardData[] };
};

type AnimeDetailsResponse = {
    Media: AnimeDetails;
};

export async function getTrendingAnime(perPage = 12): Promise<AnimeCardData[]> {
    "use cache";
    cacheLife("hours");

    const data = await apiFetch<AnimeResponse>(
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

    const data = await apiFetch<AnimeResponse>(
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

export async function getAnimeById(id: number): Promise<AnimeDetails | null> {
    "use cache";
    cacheLife("hours");

    try {
        const data = await apiFetch<AnimeDetailsResponse>(
            `
        query AnimeDetails($id: Int) {
            Media(id: $id, type: ANIME, isAdult: false) {
                id
                title { romaji english }
                coverImage { large color }
                averageScore
                format
                description
                status
                episodes
                duration
                season
                seasonYear
                genres
                studios(isMain: true) { nodes { name } }

                relations {
                    edges {
                        relationType
                        node {
                            id
                            type
                            isAdult
                            title { romaji english }
                            coverImage { large color }
                            averageScore
                            format
                        }
                    }
                }
            }
        }
        `,
            { id },
        );

        return data.Media;
    } catch (error) {
        if (error instanceof ApiError && error.status === 404) {
            return null;
        }

        throw error;
    }
}

export function getRelatedAnime(anime: AnimeDetails): AnimeCardData[] {
    return anime.relations.edges
        .filter((edge) => edge.node.type === "ANIME" && !edge.node.isAdult)
        .map((edge) => ({ ...edge.node, format: edge.node.format as AnimeFormat }));
}

export async function searchAnime(search: string, perPage = 12): Promise<AnimeCardData[]> {
    "use cache";
    cacheLife("hours");

    try {
        const data = await apiFetch<AnimeResponse>(
            `
        query SearchAnime($search: string, $perPage: Int) {
            Page(page: 1, perPage: $perPage) {
                media(search: $search, type: ANIME, sort: SEARCH_MATCH, isAdult: false) {
                    id
                    title { romaji enlgish}
                    coverImage { large color }
                    averageScore
                    format
                }
            }
        }
        `,
            { search, perPage },
        );
        return data.Page.media;
    } catch (error) {
        return [];
    }
}
