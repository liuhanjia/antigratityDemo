import { api } from "./api";

export interface UserProfile {
    id: number;
    username: string;
    nickname: string;
}

export const authService = {
    login: async (username: string, password: string) => {
        return api.post("/auth/login", { username, password });
    },

    register: async (username: string, password: string, nickname?: string) => {
        return api.post("/auth/register", { username, password, nickname });
    },

    getProfile: async (): Promise<{ data: { content: UserProfile } }> => {
        return api.get("/user/profile");
    },
};
