// Axios instance for API requests
import axios from "axios";


//One shared Axios instance for all API requests
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 10000, // 10 seconds timeout for API requests
});

export default api;

