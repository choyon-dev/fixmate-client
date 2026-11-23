"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { api, ApiError, User, ApiResponse } from "@/lib/api";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (credentials: { email: string; password: string }) => Promise<User>;
  register: (data: {
    name: string;
    email: string;
    password: string;
    role: "customer" | "technician";
    phone?: string;
  }) => Promise<User>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<User | null>;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_CACHE_KEY = "fixmate_cached_user";

function readCachedUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(USER_CACHE_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

function writeCachedUser(user: User | null) {
  if (typeof window === "undefined") return;
  try {
    if (user) {
      localStorage.setItem(USER_CACHE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_CACHE_KEY);
    }
  } catch {
  }
}

async function fetchSessionUser(): Promise<User | null> {
  try {
    const res = await api.get<ApiResponse<User>>("/auth/me");
    return res.user ?? null;
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) {
      await api.post("/auth/logout").catch(() => undefined);
    }
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  const refreshUser = useCallback(async (): Promise<User | null> => {
    const sessionUser = await fetchSessionUser();
    setUser(sessionUser);
    writeCachedUser(sessionUser);
    setIsLoading(false);
    return sessionUser;
  }, []);

  useEffect(() => {
    let isActive = true;
    const cached = readCachedUser();
    if (cached) {
      setUser(cached);
      setIsLoading(false);
    }
    fetchSessionUser().then((sessionUser) => {
      if (!isActive) return;
      setUser(sessionUser);
      writeCachedUser(sessionUser);
      setIsLoading(false);
    });
    return () => {
      isActive = false;
    };
  }, []);

  const login = async (credentials: { email: string; password: string }): Promise<User> => {
    const res = await api.post<ApiResponse<User>>("/auth/login", credentials);
    if (!res.user) {
      throw new Error(res.message || "Authentication failed");
    }
    setUser(res.user);
    writeCachedUser(res.user);
    setIsLoading(false);
    return res.user;
  };

  const register = async (data: {
    name: string;
    email: string;
    password: string;
    role: "customer" | "technician";
    phone?: string;
  }): Promise<User> => {
    const res = await api.post<ApiResponse<User>>("/auth/register", data);
    if (!res.user) {
      throw new Error(res.message || "Registration failed");
    }
    setUser(res.user);
    writeCachedUser(res.user);
    setIsLoading(false);
    return res.user;
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
    } finally {
      setUser(null);
      writeCachedUser(null);
      router.push("/sign-in");
      router.refresh();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        refreshUser,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
