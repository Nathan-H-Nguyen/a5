import AnimeGrid from "../components/anime/anime-grid";
import { getTrendingAnime, getTopRatedAnime } from "../lib/anilist/anime";
import SearchCombobox from "../components/search/search-combobox";

export default async function Home() {
    const trendingAnime = await getTrendingAnime();
    const topRatedAnime = await getTopRatedAnime();

    return (
        <>
            <section className="flex flex-col items-center sm:mt-4">
                <div className="flex flex-col items-center">
                    <h1 className="text-2xl">
                        Discover your next <span className="text-accent text-center">Anime</span>
                    </h1>
                    <p className="text-fg-muted text-center">Search from over 20,000+ titles</p>
                </div>
                <SearchCombobox />
            </section>

            <section className="mt-8 flex flex-col gap-4 sm:mt-12">
                <h2 className="text-lg sm:text-xl font-semibold">Trending</h2>
                <AnimeGrid animeList={trendingAnime} />
            </section>

            <section className="mt-8 flex flex-col gap-4 sm:mt-12">
                <h2 className="text-lg sm:text-xl font-semibold">Top Rated</h2>
                <AnimeGrid animeList={topRatedAnime} />
            </section>
        </>
    );
}
