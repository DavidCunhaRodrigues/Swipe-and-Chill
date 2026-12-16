/**
 * Modèle métier interne représentant un film propre dans toute l'interface de l'application.
 */
export interface Movie {
    id: number;
    title: string;
    overview: string;
    posterUrl: string | null;
    releaseYear: string;
    rating: number;
}
