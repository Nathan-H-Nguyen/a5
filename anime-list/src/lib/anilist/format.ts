import type { AnimeFormat, AnimeTitle } from "@/src/types/types";

const FORMAT_LABELS: Record<AnimeFormat, string> = {
    TV: "TV",
    TV_SHORT: "TV Short",
    MOVIE: "Movie",
    SPECIAL: "Special",
    OVA: "OVA",
    ONA: "ONA",
    MUSIC: "Music",
};

export function formatAnimeTitle(title: AnimeTitle): string {
    return title.english || title.romaji;
}

export function formatAnimeFormat(format: AnimeFormat): string {
    return FORMAT_LABELS[format] || format;
}
