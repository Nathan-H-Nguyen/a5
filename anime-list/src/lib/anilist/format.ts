import type { AnimeFormat, AnimeTitle } from "@/src/types/types";
import { format } from "path";

const FORMAT_LABELS: Record<AnimeFormat, string> = {
    TV: "TV",
    TV_SHORT: "TV Short",
    MOVIE: "Movie",
    SPECIAL: "Special",
    OVA: "OVA",
    ONA: "ONA",
    MUSIC: "Music",
};

const STATUS_LABELS: Record<string, string> = {
    FINISHED: "Finished",
    RELEASING: "Releasing",
    NOT_YET_RELEASED: "Not Yet Released",
    CANCELLED: "Cancelled",
    HIATUS: "Hiatus",
};

const SEASON_LABELS: Record<string, string> = {
    WINTER: "Winter",
    SPRING: "Spring",
    SUMMER: "Summer",
    FALL: "Fall",
};

export function formatAnimeTitle(title: AnimeTitle): string {
    return title.english || title.romaji;
}

export function formatAnimeFormat(format: AnimeFormat): string {
    return FORMAT_LABELS[format] || format;
}

export function formatStatus(status: string): string {
    return STATUS_LABELS[status] || status;
}

export function formatSeason(season: string, year: number): string {
    const seasonLabel = SEASON_LABELS[season] || season;
    return `${seasonLabel} ${year}`;
}
