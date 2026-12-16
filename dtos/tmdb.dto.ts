/**
 * Structures de données brutes renvoyées par l'API externe TMDB (snake_case).
 */
export interface TmdbMovieDto {
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    release_date?: string;
    vote_average: number;
}

export interface TmdbTrendingResponseDto {
    page: number;
    results: TmdbMovieDto[];
    total_pages: number;
    total_results: number;
}