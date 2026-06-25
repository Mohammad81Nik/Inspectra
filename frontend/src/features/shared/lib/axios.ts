import axios from "axios";
import { getBaseURL } from "../utils/getBaseURL";

const axiosInstance = axios.create({
  baseURL: getBaseURL(),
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
