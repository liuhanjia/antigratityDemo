import { create } from "zustand";
import { persist } from "zustand/middleware";
import { UserProfile } from "../services/auth";

interface AuthState {
    token: string | null;
    user: UserProfile | null;
    isInitialized: boolean;

    // Actions
    setToken: (token: string) => void;
    setUser: (user: UserProfile) => void;
    logout: () => void;
    setInitialized: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            token: null,
            user: null,
            isInitialized: false,

            setToken: (token) => set({ token }),
            setUser: (user) => set({ user }),
            logout: () => set({ token: null, user: null }),
            setInitialized: () => set({ isInitialized: true }),
        }),
        {
            name: "auth-storage", // localStorage 的 key
            partialize: (state) => ({ token: state.token }), // 只持久化 token，其余状态通过校验接口重新拉取
        }
    )
);
