import type { User } from "@/types/user";
import { createContext, useContext, useState, type ReactNode } from "react";

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  updateStatus: (newStatus: NonNullable<User["karateka"]>["status"]) => void;
  updateDojoStatus: (
    newStatus: "PENDING" | "ACTIVE" | "REJECTED" | "INACTIVE",
  ) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (userData: User) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("access_token");
    setUser(null);
  };

  const updateStatus = (newStatus: NonNullable<User["karateka"]>["status"]) => {
    setUser((prev) => {
      if (!prev || !prev.karateka) return prev;

      const updatedUser: User = {
        ...prev,
        karateka: {
          ...prev.karateka,
          status: newStatus,
          rejectionReason:
            newStatus === "PENDING" ? null : prev.karateka.rejectionReason,
        },
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));
      return updatedUser;
    });
  };

  const updateDojoStatus = (
    newStatus: "PENDING" | "ACTIVE" | "REJECTED" | "INACTIVE",
  ) => {
    setUser((prev) => {
      if (!prev || !prev.dojo) return prev;

      const updatedUser: User = {
        ...prev,
        dojo: {
          ...prev.dojo,
          dojoStatus: newStatus,
          rejectionReason:
            newStatus === "PENDING" ? null : prev.dojo.rejectionReason,
        },
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));
      return updatedUser;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateStatus, updateDojoStatus }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth harus dipakai di dalam AuthProvider");
  }

  return ctx;
}
