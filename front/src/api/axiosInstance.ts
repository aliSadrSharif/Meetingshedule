import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL ?? "http://localhost:3000"; // fallback to localhost if no base URL is provided

export const myAxios = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});
