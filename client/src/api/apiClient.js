import axios from "axios";
import { getToken, setToken } from "./tokenStore.js";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  withCredentials: true,
});

// Provided: attach the token to every request
apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// TODO Task 3a: response interceptor.
// When a response is a 401, and the request has not been retried yet,
// and the request url is not "/auth/refresh":
//   1. mark the request: originalRequest._retry = true
//   2. call apiClient.post("/auth/refresh") and read data.accessToken
//   3. save it with setToken(...)
//   4. set originalRequest.headers.Authorization = `Bearer ${data.accessToken}`
//   5. return apiClient(originalRequest)
// Any other error: return Promise.reject(error).
apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default apiClient;
