import axios from "axios";

const axiosInstance = axios.create({
  baseURL: 'http://localhost:1337/api',
});

// Add request interceptor to include Authorization header
axiosInstance.interceptors.request.use((config) => {
  const loggedInUser = localStorage.getItem('loggedInUser');
  if (loggedInUser) {
    const { token } = JSON.parse(loggedInUser);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default axiosInstance;
