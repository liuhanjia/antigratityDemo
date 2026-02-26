"use client";

import { useEffect, useState } from "react";
import { KanbanBoard } from "@/components/KanbanBoard";
import { AuthModal } from "@/components/AuthModal";
import { useAuthStore } from "@/store/useAuthStore";
import { authService } from "@/services/auth";

export default function Home() {
  const { token, user, setUser, logout, isInitialized, setInitialized } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Check token validity on load
    const verifyToken = async () => {
      if (token && !user) {
        try {
          const res = await authService.getProfile();
          setUser((res as any).data.content);
        } catch (e) {
          logout();
        }
      }
      setInitialized();
    };

    verifyToken();
  }, [token, user, setUser, logout, setInitialized]);

  // Next.js hydration fix: only render UI on client
  if (!mounted) return null;

  return (
    <main className="min-h-screen relative flex flex-col p-4 md:p-8 overflow-hidden">
      {/* 装饰性炫酷背景图 */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-slate-950">
        <div className="absolute -top-[40%] -left-[20%] w-[80%] h-[80%] rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute top-[20%] -right-[20%] w-[60%] h-[60%] rounded-full bg-fuchsia-600/20 blur-[120px]" />
        <div className="absolute -bottom-[40%] left-[20%] w-[80%] h-[80%] rounded-full bg-blue-600/20 blur-[120px]" />
      </div>

      {(!token || (!user && !isInitialized)) && mounted ? (
        <AuthModal />
      ) : (
        <div className="flex-1 w-full max-w-7xl mx-auto overflow-hidden">
          <KanbanBoard />
        </div>
      )}
    </main>
  );
}
