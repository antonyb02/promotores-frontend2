import { createContext, useContext } from "react";
import type { RolesUsuario } from "../../interfaces/usuarios.interface";

export type AuthStatus = "checking" | "authenticated" | "not-authenticated";
export interface UserPayload {
  id: string | number;
  usuario: string;
  rol: string;
  permisos: string[];
  exp?: number; // Timestamp de expiración estándar de JWT
}
export interface AuthContextProps {
  status: AuthStatus;
  token: string | null;
  user: UserPayload | null;
  login: (token: string) => void;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
  hasRole: (roles: RolesUsuario) => boolean;
}
export const AuthContext = createContext<AuthContextProps | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
};
