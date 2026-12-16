import { getTrendingMovies } from "@/services/tmdb.service";

export default async function HomePage() {
    const movies = await getTrendingMovies();
    const sample = movies.slice(0, 5);

    return (
        <main className="min-h-screen bg-zinc-950 text-white p-8">
            <h1 className="text-2xl font-bold mb-6">
                Swipe&amp;Chill — Test Étape 1 ({movies.length} films récupérés)
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                {sample.map((movie) => (
                    <div
                        key={movie.id}
                        className="bg-zinc-900 rounded-xl p-4 border border-zinc-800"
                    >
                        {movie.posterUrl && (
                            <img
                                src={movie.posterUrl}
                                alt={movie.title}
                                className="w-full h-64 object-cover rounded-lg mb-3"
                            />
                        )}
                        <h2 className="font-semibold text-sm">{movie.title}</h2>
                        <p className="text-xs text-zinc-400 mt-1">
                            {movie.releaseYear} • ⭐ {movie.rating}/10
                        </p>
                    </div>
                ))}
            </div>
        </main>
    );
}