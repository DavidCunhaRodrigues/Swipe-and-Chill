import { Movie } from "@/types/movie.types";
import { TmdbMovieDto, TmdbTrendingResponseDto } from "@/dtos/tmdb.dto";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

/**
 * Récupère les films tendance de la semaine depuis TMDB,
 * filtre les entrées incomplètes et les convertit vers notre modèle métier Movie.
 */
export async function getTrendingMovies(page = 1): Promise<Movie[]> {
    const token = process.env.TMDB_TOKEN;

    if (!token) {
        throw new Error("Variable TMDB_TOKEN manquante dans le .env.local");
    }


    const res = await fetch(
        `${TMDB_BASE_URL}/trending/movie/week?language=fr-FR&page=${page}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                accept: "application/json",
            },
            // Mise en cache côté serveur pendant 1h pour préserver le quota d'appels TMDB
            next: { revalidate: 3600 }
        }
    );

    if (!res.ok) {
        throw new Error(`TMDB a répondu : ${res.status}`);
    }

    const data: TmdbTrendingResponseDto = await res.json();
    const rawMovies: TmdbMovieDto[] = data.results ?? [];

    return rawMovies
        .filter((m) => m.title && m.overview && m.poster_path)
        .map((m) => ({
            id: m.id,
            title: m.title,
            overview: m.overview,
            posterUrl: m.poster_path ? `${TMDB_IMAGE_BASE_URL}${m.poster_path}` : null,
            releaseYear: m.release_date ? m.release_date.slice(0, 4) : "N/A",
            rating: Math.round(m.vote_average * 10) / 10,
        }));
}