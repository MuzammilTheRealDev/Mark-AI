import axios from "axios";

const api = axios.create({
    // baseURL: import.meta.env.BACKEND_URL,
    baseURL: "http://localhost:3000/api",
    withCredentials: true
})

export default api