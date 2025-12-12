import { createContext } from "react";
import { User } from "../Models/User";

export interface AuthContextType {
  user: User | null;
  token: string | null;
   permissions: string[];
  login: (user: any, token: string, permissions: string[]) => void;
  logout: () => void;
  hasPermission: (perm: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default AuthContext;