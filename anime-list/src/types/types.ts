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
