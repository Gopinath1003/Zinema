import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getMovieDetails } from "../services/api";
import { useMovieContext } from "../context/MovieContext";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import MovieCard from "../components/MovieCard";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isDark } = useTheme();
  const {
    isFavorite,
    addToFavs,
    removeFromFavs,
    isInWatchlist,
    addToWatchlist,
    removeFromWatchlist,
    isWatched,
    addToWatched,
    removeFromWatched,
  } = useMovieContext();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    window.scrollTo({ top: 0, behavior: "smooth" });

    getMovieDetails(id)
      .then((data) => {
        if (!isMounted) return;
        setMovie(data);
      })
      .catch((err) => {
        if (!isMounted) return;
        console.error("Failed to fetch movie details:", err);
        setError("Unable to load movie details. Please check your connection or try again later.");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-14 h-14 rounded-full border-4 border-amber-500/20 border-t-amber-400 animate-spin"></div>
        <p className={`text-sm font-medium ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          Loading film presentation...
        </p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div
        className={`max-w-xl mx-auto my-20 p-8 rounded-3xl text-center space-y-4 border ${
          isDark ? "glass-panel border-slate-800" : "bg-white border-slate-200 shadow-md"
        }`}
      >
        <div className="w-16 h-16 mx-auto rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 text-2xl">
          <i className="fa-solid fa-triangle-exclamation"></i>
        </div>
        <h2 className={`text-xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
          Film Not Found
        </h2>
        <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          {error || "Could not retrieve film information."}
        </p>
        <div className="pt-2">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const movieId = Number(movie.id);
  const fav = isFavorite(movieId);
  const watched = isWatched(movieId);
  const inWatchlist = isInWatchlist(movieId);

  // Simplified movie object for storage context
  const cleanMovieObj = {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
  };

  const requireAuth = (callback) => {
    if (!user) {
      if (window.confirm("Please sign in to save movies to your lists! Proceed to login?")) {
        navigate("/login");
      }
      return;
    }
    callback();
  };

  const handleToggleFav = () => {
    requireAuth(async () => {
      try {
        await (fav ? removeFromFavs(cleanMovieObj) : addToFavs(cleanMovieObj));
      } catch (err) {
        window.alert(err.message);
      }
    });
  };

  const handleToggleWatched = () => {
    requireAuth(async () => {
      try {
        await (watched ? removeFromWatched(cleanMovieObj) : addToWatched(cleanMovieObj));
      } catch (err) {
        window.alert(err.message);
      }
    });
  };

  const handleToggleWatchlist = () => {
    requireAuth(async () => {
      try {
        await (inWatchlist ? removeFromWatchlist(cleanMovieObj) : addToWatchlist(cleanMovieObj));
      } catch (err) {
        window.alert(err.message);
      }
    });
  };

  // Extract useful TMDB metadata
  const director = movie.credits?.crew?.find((c) => c.job === "Director")?.name;
  const topCast = movie.credits?.cast?.slice(0, 8) || [];
  const trailer = movie.videos?.results?.find(
    (v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")
  );
  const similarMovies = movie.similar?.results?.slice(0, 5) || [];
  const runtimeHours = Math.floor((movie.runtime || 0) / 60);
  const runtimeMins = (movie.runtime || 0) % 60;
  const runtimeDisplay = movie.runtime
    ? `${runtimeHours > 0 ? `${runtimeHours}h ` : ""}${runtimeMins}m`
    : null;
  const votePercent = Math.round((movie.vote_average || 0) * 10);

  // Primary background: backdrop_path or poster_path
  const bgImage = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : movie.poster_path
    ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
    : null;

  return (
    <div className="relative min-h-screen isolate overflow-hidden">
      {/* Dynamic Movie Poster / Backdrop Background */}
      {bgImage && (
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          {/* Main Backdrop Image */}
          <img
            src={bgImage}
            alt=""
            className={`w-full h-full object-cover object-top scale-105 transform motion-safe:transition-transform duration-1000 ${
              isDark ? "filter brightness-60 contrast-105" : "filter brightness-95 opacity-25"
            }`}
          />

          {/* Gradients to seamlessly blend into background theme */}
          {isDark ? (
            <>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17] via-[#0b0f17]/70 to-[#0b0f17]/40"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f17]/90 via-[#0b0f17]/50 to-[#0b0f17]/80"></div>
              <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-b from-transparent to-[#0b0f17]"></div>
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc] via-[#f8fafc]/80 to-[#f8fafc]/50"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#f8fafc]/95 via-[#f8fafc]/70 to-[#f8fafc]/85"></div>
              <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-b from-transparent to-[#f8fafc]"></div>
            </>
          )}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 relative z-10">
        {/* Navigation Breadcrumb / Back button */}
        <div
          className={`flex items-center gap-3 text-xs font-semibold ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          <button
            onClick={() => navigate(-1)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition ${
              isDark
                ? "bg-slate-900/80 hover:bg-slate-800 border-slate-800 text-slate-200"
                : "bg-white hover:bg-slate-100 border-slate-200 text-slate-700 shadow-sm"
            }`}
          >
            <i className="fa-solid fa-arrow-left"></i>
            <span>Back</span>
          </button>
          <span>/</span>
          <Link to="/home" className="hover:text-amber-500 transition">
            Browse
          </Link>
          <span>/</span>
          <span
            className={`truncate max-w-xs ${
              isDark ? "text-slate-200" : "text-slate-800 font-semibold"
            }`}
          >
            {movie.title}
          </span>
        </div>

        {/* Hero Details Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Movie Poster with glow */}
          <div className="lg:col-span-4 flex flex-col items-center sm:items-start">
            <div
              className={`relative rounded-3xl overflow-hidden shadow-2xl border max-w-sm w-full group ${
                isDark ? "border-slate-700/60 shadow-black/90" : "border-slate-200 shadow-xl"
              }`}
            >
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "https://placehold.co/500x750/0f172a/94a3b8?text=No+Poster"
                }
                alt={movie.title}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
            </div>

            {/* Quick Action Buttons Under Poster */}
            <div className="w-full max-w-sm mt-5 grid grid-cols-3 gap-2.5">
              <button
                onClick={handleToggleFav}
                className={`flex flex-col items-center justify-center gap-1.5 py-3 rounded-2xl text-xs font-semibold border transition ${
                  fav
                    ? "bg-rose-500 text-white border-rose-400 shadow-lg shadow-rose-500/20"
                    : isDark
                    ? "glass-panel text-slate-300 hover:text-white hover:border-rose-500/40"
                    : "bg-white border-slate-200 text-slate-700 hover:text-rose-600 hover:border-rose-400 shadow-sm"
                }`}
              >
                <i className={`fa-heart text-base ${fav ? "fa-solid" : "fa-regular"}`}></i>
                <span>{fav ? "Favorited" : "Favorite"}</span>
              </button>

              <button
                onClick={handleToggleWatched}
                className={`flex flex-col items-center justify-center gap-1.5 py-3 rounded-2xl text-xs font-semibold border transition ${
                  watched
                    ? "bg-emerald-500 text-white border-emerald-400 shadow-lg shadow-emerald-500/20"
                    : isDark
                    ? "glass-panel text-slate-300 hover:text-white hover:border-emerald-500/40"
                    : "bg-white border-slate-200 text-slate-700 hover:text-emerald-600 hover:border-emerald-400 shadow-sm"
                }`}
              >
                <i className="fa-solid fa-check text-base"></i>
                <span>{watched ? "Watched" : "Mark Done"}</span>
              </button>

              <button
                onClick={handleToggleWatchlist}
                className={`flex flex-col items-center justify-center gap-1.5 py-3 rounded-2xl text-xs font-semibold border transition ${
                  inWatchlist
                    ? "bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20"
                    : isDark
                    ? "glass-panel text-slate-300 hover:text-white hover:border-amber-500/40"
                    : "bg-white border-slate-200 text-slate-700 hover:text-amber-600 hover:border-amber-400 shadow-sm"
                }`}
              >
                <i
                  className={`fa-bookmark text-base ${
                    inWatchlist ? "fa-solid" : "fa-regular"
                  }`}
                ></i>
                <span>{inWatchlist ? "In List" : "Watchlist"}</span>
              </button>
            </div>
          </div>

          {/* Right Column: In-depth Film Information */}
          <div className="lg:col-span-8 space-y-6">
            {/* Title & Tagline */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                {movie.status && (
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-500">
                    {movie.status}
                  </span>
                )}
                {movie.release_date && (
                  <span
                    className={`text-xs font-medium ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {movie.release_date.split("-")[0]}
                  </span>
                )}
                {runtimeDisplay && (
                  <>
                    <span className="text-slate-400">•</span>
                    <span
                      className={`text-xs font-medium ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {runtimeDisplay}
                    </span>
                  </>
                )}
              </div>

              <h1
                className={`text-3xl sm:text-5xl font-black tracking-tight leading-tight drop-shadow-md ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="mt-2 text-base sm:text-lg text-amber-500 italic font-medium drop-shadow">
                  &ldquo;{movie.tagline}&rdquo;
                </p>
              )}
            </div>

            {/* Ratings & Key Metrics Row */}
            <div
              className={`flex flex-wrap items-center gap-4 py-4 rounded-2xl px-5 border ${
                isDark
                  ? "border-slate-700/60 glass-panel"
                  : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-500 text-lg font-bold">
                  <i className="fa-solid fa-star"></i>
                </div>
                <div>
                  <div
                    className={`text-lg font-bold leading-none ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}{" "}
                    <span
                      className={`text-xs font-normal ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      / 10
                    </span>
                  </div>
                  <div
                    className={`text-[11px] mt-0.5 ${
                      isDark ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {movie.vote_count?.toLocaleString()} votes ({votePercent}% liked)
                  </div>
                </div>
              </div>

              {director && (
                <div
                  className={`pl-4 border-l ${
                    isDark ? "border-slate-700/60" : "border-slate-200"
                  }`}
                >
                  <div
                    className={`text-[11px] font-semibold uppercase tracking-wider ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Directed by
                  </div>
                  <div
                    className={`text-sm font-bold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {director}
                  </div>
                </div>
              )}

              {movie.original_language && (
                <div
                  className={`pl-4 border-l ${
                    isDark ? "border-slate-700/60" : "border-slate-200"
                  }`}
                >
                  <div
                    className={`text-[11px] font-semibold uppercase tracking-wider ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Language
                  </div>
                  <div
                    className={`text-sm font-bold uppercase ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {movie.original_language}
                  </div>
                </div>
              )}
            </div>

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className={`text-xs font-semibold px-3 py-1 rounded-xl border transition shadow-sm ${
                      isDark
                        ? "bg-slate-900/90 border-slate-700 text-slate-200 hover:border-amber-500/40"
                        : "bg-white border-slate-200 text-slate-700 hover:border-amber-500"
                    }`}
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {/* Storyline / Overview */}
            <div
              className={`space-y-2 p-5 rounded-2xl border ${
                isDark ? "glass-panel border-slate-800" : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500">
                Storyline Overview
              </h3>
              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  isDark ? "text-slate-200" : "text-slate-700"
                }`}
              >
                {movie.overview || "No overview available for this film."}
              </p>
            </div>

            {/* Financial / Extra Stats */}
            {(movie.budget > 0 || movie.revenue > 0) && (
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 pt-2">
                {movie.budget > 0 && (
                  <div
                    className={`rounded-2xl p-4 border ${
                      isDark
                        ? "glass-panel border-slate-800"
                        : "bg-white border-slate-200 shadow-sm"
                    }`}
                  >
                    <span
                      className={`text-[11px] font-semibold uppercase ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      Budget
                    </span>
                    <div
                      className={`text-base font-bold mt-0.5 ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      ${movie.budget.toLocaleString()}
                    </div>
                  </div>
                )}
                {movie.revenue > 0 && (
                  <div
                    className={`rounded-2xl p-4 border ${
                      isDark
                        ? "glass-panel border-slate-800"
                        : "bg-white border-slate-200 shadow-sm"
                    }`}
                  >
                    <span
                      className={`text-[11px] font-semibold uppercase ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      Box Office Revenue
                    </span>
                    <div className="text-base font-bold text-emerald-500 mt-0.5">
                      ${movie.revenue.toLocaleString()}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Trailer preview if available */}
            {trailer && (
              <div className="pt-2">
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 shadow-xl shadow-red-600/25 transition transform hover:-translate-y-0.5"
                >
                  <i className="fa-brands fa-youtube text-base"></i>
                  <span>Watch Official Trailer</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Cast Section */}
        {topCast.length > 0 && (
          <div
            className={`space-y-4 pt-6 border-t ${
              isDark ? "border-slate-800/80" : "border-slate-200"
            }`}
          >
            <h3
              className={`text-lg sm:text-xl font-bold flex items-center gap-2 ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              <i className="fa-solid fa-users text-amber-500 text-sm"></i>
              Top Billed Cast
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
              {topCast.map((actor) => (
                <div
                  key={actor.id}
                  className={`rounded-2xl overflow-hidden border flex flex-col text-center ${
                    isDark
                      ? "glass-panel border-slate-800/80"
                      : "bg-white border-slate-200 shadow-sm"
                  }`}
                >
                  <div className="aspect-[3/4] w-full bg-slate-950 overflow-hidden">
                    <img
                      src={
                        actor.profile_path
                          ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                          : "https://placehold.co/185x278/0f172a/94a3b8?text=No+Photo"
                      }
                      alt={actor.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-2 flex-1 flex flex-col justify-center">
                    <p
                      className={`text-xs font-bold line-clamp-1 ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {actor.name}
                    </p>
                    <p
                      className={`text-[10px] line-clamp-1 ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {actor.character}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Similar / Recommended Movies */}
        {similarMovies.length > 0 && (
          <div
            className={`space-y-4 pt-6 border-t ${
              isDark ? "border-slate-800/80" : "border-slate-200"
            }`}
          >
            <h3
              className={`text-lg sm:text-xl font-bold flex items-center gap-2 ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              <i className="fa-solid fa-sparkles text-amber-500 text-sm"></i>
              More Like This
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
              {similarMovies.map((similar) => (
                <MovieCard key={similar.id} movie={similar} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MovieDetails;
