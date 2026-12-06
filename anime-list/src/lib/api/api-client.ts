import "server-only";

// Public info so no need to put in .env
const ANILIST_URL = "https://graphql.anilist.co";

export class ApiError extends Error {
    status: number;

    constructor(message: string, status: number) {
        super(message);
        this.name = "ApiError";
        this.status = status;
    }
}

type GraphQLResponse<T> = {
    data: T;
    errors?: { message: string; status?: number }[];
};

export async function apiFetch<T>(
    query: string,
    variables: Record<string, unknown> = {},
): Promise<T> {
    let response: Response;

    try {
        response = await fetch(ANILIST_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                query: query,
                variables: variables,
            }),
        });
    } catch {
        throw new ApiError("API couldn't be reached", 503);
    }

    // Check if we're getting rate limited (90 req/min)
    // Honestly shouldn't matter since this is a local project but might as well check
    if (response.status === 429) {
        throw new ApiError("Ratelimited, stay below 90 req/min", 429);
    }

    let json: GraphQLResponse<T>;

    try {
        json = await response.json();
    } catch {
        throw new ApiError("Error, AniList returned invalid response", response.status);
    }

    if (!response.ok || json.errors?.length || !json.data) {
        throw new ApiError(
            json.errors?.[0].message ?? "AniList request failed",
            json.errors?.[0].status ?? response.status,
        );
    }

    return json.data;
}
