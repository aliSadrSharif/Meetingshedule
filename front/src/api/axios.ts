import axios from "axios";

export const apiClient = axios.create({
  baseURL: "http://localhost:3000", // this should be in .env file for protection
  headers: {
    "Content-Type": "application/json",
  },
});
