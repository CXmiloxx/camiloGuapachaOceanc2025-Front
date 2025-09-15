import axios from "axios";
import { envs } from "../config/envs";

const apiClient = axios.create({
  baseURL: envs.API,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("❌ Error en la API:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default apiClient;
