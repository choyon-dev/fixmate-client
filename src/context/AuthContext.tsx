"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { api, User, ApiResponse } from "@/lib/api";

interface AuthContextType {
  user: User | null;
  token: string | null;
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

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  const syncSessionCookies = (authToken: string | null, role: string | null) => {
    if (authToken && role) {
      document.cookie = `fixmate_token=${authToken}; path=/; max-age=604800; SameSite=Lax`;
      document.cookie = `fixmate_role=${role}; path=/; max-age=604800; SameSite=Lax`;
    } else {
      document.cookie = "fixmate_token=; path=/; max-age=0; SameSite=Lax";
      document.cookie = "fixmate_role=; path=/; max-age=0; SameSite=Lax";
    }
  };

  const refreshUser = useCallback(async (): Promise<User | null> => {
    try {
      const storedToken = localStorage.getItem("fixmate_token");
      if (!storedToken) {
        setUser(null);
        setToken(null);
        syncSessionCookies(null, null);
        setIsLoading(false);
        return null;
      }

      setToken(storedToken);
      const res = await api.get<ApiResponse<User>>("/auth/me");
      if (res.user) {
        setUser(res.user);
        syncSessionCookies(storedToken, res.user.role);
        return res.user;
      }
      return null;
    } catch {
      localStorage.removeItem("fixmate_token");
      setUser(null);
      setToken(null);
      syncSessionCookies(null, null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (credentials: { email: string; password: string }): Promise<User> => {
    const res = await api.post<ApiResponse<User>>("/auth/login", credentials);
    if (!res.token || !res.user) {
      throw new Error(res.message || "Authentication failed");
    }

    localStorage.setItem("fixmate_token", res.token);
    setToken(res.token);
    setUser(res.user);
    syncSessionCookies(res.token, res.user.role);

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
    if (!res.token || !res.user) {
      throw new Error(res.message || "Registration failed");
    }

    localStorage.setItem("fixmate_token", res.token);
    setToken(res.token);
    setUser(res.user);
    syncSessionCookies(res.token, res.user.role);

    return res.user;
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
    } finally {
      localStorage.removeItem("fixmate_token");
      setUser(null);
      setToken(null);
      syncSessionCookies(null, null);
      router.push("/sign-in");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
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
