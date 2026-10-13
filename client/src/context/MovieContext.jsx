import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import {
  getListsApi,
  toggleFavoriteApi,
  toggleWatchedApi,
  toggleWatchlistApi,
} from "../services/listsApi";

const MovieContext = createContext(null);

const MovieProviderInner = ({ children, token }) => {
  const [favs, setFavs] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [watched, setWatched] = useState([]);

  const setLists = (lists) => {
    setFavs(lists.favorites || []);
    setWatchlist(lists.watchlist || []);
    setWatched(lists.watched || []);
  };

  useEffect(() => {
    let active = true;
    if (!token) {
      return undefined;
    }

    getListsApi(token)
      .then((lists) => active && setLists(lists))
      .catch(() => active && setLists({}))
    return () => { active = false; };
  }, [token]);

  const toggle = async (request, movie) => {
    if (!token) throw new Error("Please sign in to save movies to your lists.");
    const { lists } = await request({ token, movie });
    setLists(lists);
  };

  const value = {
    favs,
    watchlist,
    watched,
    addToFavs: (movie) => toggle(toggleFavoriteApi, movie),
    removeFromFavs: (movie) => toggle(toggleFavoriteApi, movie),
    addToWatchlist: (movie) => toggle(toggleWatchlistApi, movie),
    removeFromWatchlist: (movie) => toggle(toggleWatchlistApi, movie),
    addToWatched: (movie) => toggle(toggleWatchedApi, movie),
    removeFromWatched: (movie) => toggle(toggleWatchedApi, movie),
    isFavorite: (id) => favs.some((movie) => movie.id === id),
    isInWatchlist: (id) => watchlist.some((movie) => movie.id === id),
    isWatched: (id) => watched.some((movie) => movie.id === id),
  };

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
};

export const MovieProvider = ({ children }) => {
  const { token } = useAuth();
  return <MovieProviderInner key={token || "guest"} token={token}>{children}</MovieProviderInner>;
};

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) throw new Error("useMovieContext must be used within MovieProvider");
  return context;
};
