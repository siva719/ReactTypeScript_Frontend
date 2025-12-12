import { ReactNode, useState } from "react";
import AuthContext from "./AuthContext";
import { User } from "../Models/User";

interface Props {
  children: ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<User | null>(
    JSON.parse(localStorage.getItem("User") || "null")
  );

  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );

  const [permissions, setPermissions] = useState<string[]>(
    JSON.parse(localStorage.getItem("permissions") || "[]")
  );

  const login = (user: User, token: string, perms: string[]) => {
    setUser(user);
    setToken(token);
    setPermissions(perms);

    localStorage.setItem("User", JSON.stringify(user));
    localStorage.setItem("token", token);
    localStorage.setItem("permissions", JSON.stringify(perms));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setPermissions([]);
    localStorage.clear();
  };

  const hasPermission = (perm: string) => {
    return permissions.includes(perm);
  };

  return (
    <AuthContext.Provider
      value={{ user, token, permissions, login, logout, hasPermission }}
    >
      {children}
    </AuthContext.Provider>
  );
};
