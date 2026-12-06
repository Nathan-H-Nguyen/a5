export type AnimeTitle = {
    romaji: string; // Romaji is the Romanized version of the Japanese title
    english: string;
};

export type AnimeFormat = "TV" | "TV_SHORT" | "MOVIE" | "SPECIAL" | "OVA" | "ONA" | "MUSIC";

export type AnimeCardData = {
    id: number;
    title: AnimeTitle;
    coverImage: {
        large: string;
        color: string;
    };
    averageScore: number;
    format: AnimeFormat;
};

export type AnimeDetails = {
    id: number;
    title: AnimeTitle;
    coverImage: {
        large: string;
        color: string;
    };
    averageScore: number;
    format: AnimeFormat;
    description: string;
    status: string;
    episodes: number;
    duration: number; // Duration in minutes
    season: string;
    seasonYear: number;
    genres: string[];
    studios: {
        nodes: {
            name: string;
        }[];
    };
    relations: {
        edges: AnimeRelationEdge[];
    };
};

export type AnimeRelationEdge = {
    relationType: string;
    node: Omit<AnimeCardData, "format"> & {
        type: "ANIME" | "MANGA";
        isAdult: boolean;
        format: string;
    };
};
