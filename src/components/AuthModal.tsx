"use client";

import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { authService } from "../services/auth";
import { Check, X, Loader2 } from "lucide-react";

export function AuthModal() {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [nickname, setNickname] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { setToken, setUser } = useAuthStore();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (isLogin) {
                const res = await authService.login(username, password);
                // The API wrap we built unrolls axios, so res should have .data or we cast it
                // Depending on api interceptor, it returns response.data
                const token = (res as any).data.content;
                setToken(token);

                // Fetch profile
                const profileRes = await authService.getProfile();
                setUser((profileRes as any).data.content);
            } else {
                await authService.register(username, password, nickname);
                // auto login after register
                const res = await authService.login(username, password);
                const token = (res as any).data.content;
                setToken(token);

                const profileRes = await authService.getProfile();
                setUser((profileRes as any).data.content);
            }
        } catch (err: any) {
            setError(err?.message || "Authentication failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md transition-all">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col items-center p-8 transform transition-all duration-500 hover:scale-[1.01] border border-white/40 ring-1 ring-black/5">
                <div className="w-16 h-16 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-2xl shadow-lg flex items-center justify-center mb-6 transform -rotate-6">
                    <span className="text-white font-bold text-3xl italic">A</span>
                </div>

                <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mb-2">
                    {isLogin ? "Welcome back" : "Create account"}
                </h2>
                <p className="text-slate-500 mb-8 text-center max-w-xs">
                    {isLogin
                        ? "Enter your credentials to access your Kanban board."
                        : "Sign up to start organizing your life and projects."}
                </p>

                {error && (
                    <div className="w-full bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-start text-sm border border-red-100">
                        <X className="w-4 h-4 mr-2 mt-0.5 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="w-full space-y-5">
                    {!isLogin && (
                        <div className="space-y-1">
                            <label className="text-sm font-semibold text-slate-700 ml-1">Nickname</label>
                            <input
                                type="text"
                                value={nickname}
                                onChange={(e) => setNickname(e.target.value)}
                                placeholder="How should we call you?"
                                className="w-full px-4 py-3 bg-slate-50 text-slate-900 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                            />
                        </div>
                    )}

                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700 ml-1">Username</label>
                        <input
                            required
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="e.g. bigboss"
                            className="w-full px-4 py-3 bg-slate-50 text-slate-900 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700 ml-1">Password</label>
                        <input
                            required
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full px-4 py-3 bg-slate-50 text-slate-900 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-md shadow-blue-500/20 transform hover:-translate-y-0.5 transition-all outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex justify-center items-center mt-4"
                    >
                        {loading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            isLogin ? "Sign In" : "Sign Up"
                        )}
                    </button>
                </form>

                <div className="mt-8 text-slate-500 text-sm">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <button
                        type="button"
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError(""); // clear previous errors
                        }}
                        className="ml-2 text-blue-600 font-bold hover:underline py-1 px-2 rounded-lg hover:bg-blue-50 transition-colors outline-none"
                    >
                        {isLogin ? "Create one" : "Sign In"}
                    </button>
                </div>
            </div>
        </div>
    );
}
