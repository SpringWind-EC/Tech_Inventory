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

// GET /api/auth/csrf
type CsrfToken = {
    token: string;
    headerName: string;
};

// When changing data - need CSRF token 
const METHODS_NEEDING_CSRF = ["post", "put", "patch", "delete"];

api.interceptors.request.use(async (config) => {
    const method = (config.method ?? "get").toLowerCase();

    if (METHODS_NEEDING_CSRF.includes(method)) {
        const response = await api.get<CsrfToken>("/auth/csrf"); // getting fresh token
        config.headers[response.data.headerName] = response.data.token;
    }
    return config;
});

export default api;

