import { useState } from "react";
import "./App.css"; // NEW: use external CSS

// TMDB API Key
const TMDB_KEY = "f57b5e8965eb6b4c8e5ee4eb43234034";

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // ⭐ Fetch poster from TMDB
  const fetchPoster = async (title) => {
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_KEY}&query=${encodeURIComponent(
      title
    )}`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.results?.length > 0 && data.results[0].poster_path) {
        return "https://image.tmdb.org/t/p/w500" + data.results[0].poster_path;
      }
    } catch (err) {
      console.error("Poster fetch failed:", err);
    }

    return "/placeholder.png"; // optional local fallback
  };

  // ⭐ Search movies
  const searchMovies = async () => {
    const res = await fetch(`/search?title=${encodeURIComponent(query)}`);
    const data = await res.json();

    const moviesWithPosters = await Promise.all(
      data.map(async (movie) => ({
        ...movie,
        poster: await fetchPoster(movie.title),
      }))
    );

    setResults(moviesWithPosters);
  };

  return (
    <div className="background">
      <div className="search-wrapper">
        <h2 className="search-title">🎬 Movie Search</h2>

        {/* Search Input */}
        <input
          className="search-input"
          type="text"
          placeholder="Enter movie title"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {/* Search Button */}
        <button onClick={searchMovies} className="search-btn">
          Search
        </button>

        <h3 style={{ marginTop: "20px" }}>Results:</h3>

        {/* Results */}
        {results.length === 0 ? (
          <p>No movies found.</p>
        ) : (
          <div className="movies-grid">
            {results.map((movie, index) => (
              <div key={index} className="movie-card">
                <img src={movie.poster} alt={movie.title} className="movie-poster" />

                <div className="movie-info">
                  <p className="movie-title">{movie.title}</p>
                  <p className="movie-rating">⭐ {movie.rating}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
