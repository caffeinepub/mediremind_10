import { createContext, createElement, useContext } from "react";

interface AuthState {
  isLoggedIn: boolean;
  username: string | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthState>({
  isLoggedIn: true,
  username: "User",
  login: () => true,
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return createElement(
    AuthContext.Provider,
    {
      value: {
        isLoggedIn: true,
        username: "User",
        login: () => true,
        logout: () => {},
      },
    },
    children,
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
