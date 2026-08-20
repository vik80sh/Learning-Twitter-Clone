import axios from "axios";

const baseURL = "http://localhost:8081/api/v1";

export const api = axios.create({
  baseURL: baseURL,
  withCredentials: true, // Crucial for sending/receiving HTTP-only cookies
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let failedQueue: { resolve: (value?: unknown) => void; reject: (reason?: any) => void; }[] = [];

const processQueue = (error: unknown) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve();
    }
  });
  failedQueue = [];
};

api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check for 401 status and ensure this request hasn't been retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      // Avoid infinite loops if the refresh request itself returns 401
      if (originalRequest.url === "/auth/refresh") {
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      // Queue concurrent requests while token refresh is in progress
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => api(originalRequest))
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;

      try {
        // Trigger refresh endpoint; browser attaches HTTP-only refresh cookie automatically
        await api.post("/auth/refresh");
        
        processQueue(null);
        return api(originalRequest); // Retry the original failed request
      } catch (refreshError) {
        processQueue(refreshError);
        // Optional: Trigger logout flow or redirect user to login
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);