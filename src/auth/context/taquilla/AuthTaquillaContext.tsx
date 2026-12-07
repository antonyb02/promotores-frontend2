import { createContext, useContext } from "react";

export type AuthTaquillaStatus =
  | "checking"
  | "authenticated"
  | "not-authenticated";
export interface TaquillaPayload {
  id: string | number;
  taquilla: string;
  tipo: "TAQUILLA";
  exp?: number; // Timestamp de expiración estándar de JWT
}
export interface AuthTaquillaContextProps {
  status: AuthTaquillaStatus;
  token: string | null;
  user: TaquillaPayload | null;
  login: (token: string) => void;
  logout: () => void;
}
export const AuthTaquillaContext =
  createContext<AuthTaquillaContextProps | null>(null);

export const useAuthTaquilla = () => {
  const context = useContext(AuthTaquillaContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthTaquillaProvider");
  }
  return context;
};
