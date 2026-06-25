import axios from "axios";
import env from "../utils/env";

const axiosInstance = axios.create({
  baseURL: env.API_URL,
});

// axiosInstance.interceptors.request.use(
//   (config) => {
//     return config;
//   },
//   (error) => error,
// );

// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     return Promise.reject(error);
//   },
// );

export default axiosInstance;
