import axios from "axios"

const defaultBackend = import.meta.env.DEV
  ? "http://localhost:3000"
  : "https://task-manger-mern-app-tot2.vercel.app"

const backendUrl = (import.meta.env.VITE_BACKEND_URL || defaultBackend).replace(/\/$/, "")
const BASE_URL = `${backendUrl}/api`

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
})

export default axiosInstance
