import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL;

if (!baseURL) {
    throw new Error("Missing VITE_API_BASE_URL. Set it in your .env file.");
}

export const postApi = axios.create(
    {
        baseURL,
        timeout: 5000,
        headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        },
    }
)