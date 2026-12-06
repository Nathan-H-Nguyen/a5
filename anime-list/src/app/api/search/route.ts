import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { searchAnime } from "@/src/lib/anilist/anime";

export async function GET(request: NextRequest) {
    var query = (request.nextUrl.searchParams.get("q") ?? "").trim();
    if (!query) query = "";

    if (query.length < 2) {
        return NextResponse.json({ results: [] });
    }

    try {
        const results = await searchAnime(query);
        return NextResponse.json({ results });
    } catch (error) {
        return NextResponse.json({ error: "Error when searching" }, { status: 502 });
    }
}
