import { apiClient } from "./apiClient";

export const registerApi = async ({ name, email, password }) => {
  const res = await apiClient.post("/auth/register", { name, email, password });
  return res.data;
};

export const loginApi = async ({ email, password }) => {
  const res = await apiClient.post("/auth/login", { email, password });
  return res.data;
};

export const meApi = async (token) => {
  const res = await apiClient.get("/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
