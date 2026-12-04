import { useMovieContext } from "../context/MovieContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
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

  const { user } = useAuth();
  const navigate = useNavigate();

  const fav = isFavorite(movie.id);
  const watched = isWatched(movie.id);
  const inWatchlist = isInWatchlist(movie.id);

  const requireAuth = (callback) => {
    if (!user) {
      if (window.confirm("Please sign in to save movies to your lists! Proceed to login?")) {
        navigate("/login");
      }
      return;
    }
    callback();
  };

  const handleCardClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  async function handleFavs(e) {
    e.preventDefault();
    e.stopPropagation();
    requireAuth(async () => {
      try {
        await (fav ? removeFromFavs(movie) : addToFavs(movie));
      } catch (error) {
        window.alert(error.message);
      }
    });
  }

  async function handleWatched(e) {
    e.preventDefault();
    e.stopPropagation();
    requireAuth(async () => {
      try {
        await (watched ? removeFromWatched(movie) : addToWatched(movie));
      } catch (error) {
        window.alert(error.message);
      }
    });
  }

  async function handleWatchlist(e) {
    e.preventDefault();
    e.stopPropagation();
    requireAuth(async () => {
      try {
        await (inWatchlist ? removeFromWatchlist(movie) : addToWatchlist(movie));
      } catch (error) {
        window.alert(error.message);
      }
    });
  }

  const votePercent = Math.round((movie.vote_average || 0) * 10);

  const voteBadgeColor =
    votePercent >= 75
      ? "theme-success-badge"
      : votePercent >= 55
      ? "theme-accent-badge"
      : "theme-danger-badge";

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://placehold.co/500x750/0f172a/94a3b8?text=No+Poster";

  const releaseYear = movie.release_date
    ? movie.release_date.split("-")[0]
    : "TBA";

  return (
    <div
      onClick={handleCardClick}
      className="group relative flex flex-col rounded-2xl border theme-surface theme-card-hover shadow-md transition-all duration-300 transform hover:-translate-y-1 overflow-hidden cursor-pointer"
    >
      {/* Poster Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden theme-media-bg">
        <img
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={posterUrl}
          alt={movie.title}
          loading="lazy"
        />

        {/* Ambient Dark Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 opacity-60 group-hover:opacity-80 transition duration-300 pointer-events-none"></div>

        {/* Rating pill top-left */}
        <div
          className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md text-[11px] font-bold border backdrop-blur-md flex items-center gap-1 shadow-sm ${voteBadgeColor}`}
        >
          <i className="fa-solid fa-star text-[9px]"></i>
          <span>{votePercent}%</span>
        </div>

        {/* Quick actions top-right */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 opacity-90 sm:opacity-0 sm:-translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out z-10"
        >
          {/* Favorite */}
          <button
            onClick={handleFavs}
            title={fav ? "Remove from favourites" : "Add to favourites"}
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition shadow-md ${
              fav
                ? "theme-danger-active"
                : "theme-overlay-btn theme-danger-hover"
            }`}
          >
            <i className={`fa-heart text-xs ${fav ? "fa-solid" : "fa-regular"}`}></i>
          </button>

          {/* Watched */}
          <button
            onClick={handleWatched}
            title={watched ? "Remove from watched" : "Mark as watched"}
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition shadow-md ${
              watched
                ? "theme-success-active"
                : "theme-overlay-btn theme-success-hover"
            }`}
          >
            <i className="fa-solid fa-check text-xs"></i>
          </button>

          {/* Watchlist */}
          <button
            onClick={handleWatchlist}
            title={inWatchlist ? "Remove from watchlist" : "Add to watchlist"}
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition shadow-md ${
              inWatchlist
                ? "theme-watchlist-active"
                : "theme-overlay-btn theme-watchlist-hover"
            }`}
          >
            <i
              className={`fa-bookmark text-xs ${
                inWatchlist ? "fa-solid" : "fa-regular"
              }`}
            ></i>
          </button>
        </div>
      </div>

      {/* Info content */}
      <div className="p-3.5 flex flex-col flex-1 justify-between transition-colors">
        <div>
          <span className="text-[11px] font-medium tracking-wide theme-accent-text">
            {releaseYear}
          </span>
          <h4
            className="text-sm font-semibold line-clamp-1 transition theme-text group-hover:opacity-80"
            title={movie.title}
          >
            {movie.title}
          </h4>
        </div>

        {/* Small indicators */}
        <div className="flex items-center gap-2 mt-2 pt-2 border-t theme-border-muted theme-text-muted text-[11px]">
          <span className="flex items-center gap-1">
            <i className="fa-solid fa-circle-info theme-accent-text text-[10px]"></i>
            Details
          </span>
          {(fav || watched || inWatchlist) && (
            <span className="ml-auto flex items-center gap-1.5 text-xs">
              {fav && <i className="fa-solid fa-heart theme-danger-text" title="Favorited"></i>}
              {watched && <i className="fa-solid fa-check theme-success-text" title="Watched"></i>}
              {inWatchlist && <i className="fa-solid fa-bookmark theme-accent-text" title="In Watchlist"></i>}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
