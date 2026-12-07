import axios from "axios";
import { jwtDecode } from "jwt-decode";
import type { TaquillaPayload } from "../auth/context/taquilla/AuthTaquillaContext";

//const baseURL = import.meta.env.VITE_SERVIDOR_URL_LOCAL;
const baseURL = `${import.meta.env.VITE_SERVIDOR_URL_NUBE}`;
if (!baseURL) {
  console.warn(
    "⚠️ VITE_SERVIDOR_URL_LOCAL no está definida en el archivo .env",
  );
}
const ServidorApi = axios.create({
  baseURL: baseURL + "/api",
  timeout: 10 * 1000,
  headers: {
    "Content-Type": "application/json",
  },
});

//TODO: interceptores
ServidorApi.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

ServidorApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem("token");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

const TaquillaApi = axios.create({
  baseURL: baseURL + "/api",
  timeout: 10 * 1000,
  headers: {
    "Content-Type": "application/json",
  },
});

TaquillaApi.interceptors.request.use((config) => {
  const tokenTaquilla = sessionStorage.getItem("tokenTaquilla");
  if (tokenTaquilla) {
    config.headers.Authorization = `Bearer ${tokenTaquilla}`;
    const payload = jwtDecode<TaquillaPayload>(tokenTaquilla);
    config.params = { ...config.params, idTaquilla: payload.id };
  }
  return config;
});

TaquillaApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem("tokenTaquilla");
      if (window.location.pathname !== "/ventas/login") {
        window.location.href = "/ventas/login";
      }
    }
    return Promise.reject(error);
  },
);

export { ServidorApi, TaquillaApi };
