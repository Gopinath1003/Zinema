import { apiClient } from "./apiClient";

export const getListsApi = async (token) => {
  const res = await apiClient.get("/lists/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const toggleFavoriteApi = async ({ token, movie }) => {
  const res = await apiClient.post(
    "/lists/favorites",
    { movie },
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return res.data;
};

export const toggleWatchlistApi = async ({ token, movie }) => {
  const res = await apiClient.post(
    "/lists/watchlist",
    { movie },
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return res.data;
};

export const toggleWatchedApi = async ({ token, movie }) => {
  const res = await apiClient.post(
    "/lists/watched",
    { movie },
    { headers: { Authorization: `Bearer ${token}` } },
  );
  return res.data;
};
