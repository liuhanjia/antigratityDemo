import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

// 创建 axios 实例
export const api = axios.create({
    baseURL: "http://localhost:8083",
    timeout: 10000,
});

// 请求拦截器：自动携带 Token
api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// 响应拦截器：处理 Token 失效等全局错误
api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        if (error.response?.status === 401) {
            // Token 过期或无效，触发强制登出
            useAuthStore.getState().logout();
        }
        return Promise.reject(error.response?.data || error);
    }
);
