import { useState, type ReactNode } from "react";
import { AuthContext, type AuthStatus, type UserPayload } from "./AuthContext";
import { jwtDecode } from "jwt-decode";
import type { RolesUsuario } from "../../interfaces/usuarios.interface";

interface AuthProviderProps {
  children: ReactNode;
}
interface AuthState {
  status: AuthStatus;
  token: string | null;
  user: UserPayload | null;
}

const decodeAndValidateToken = (token: string): UserPayload | null => {
  try {
    const decoded = jwtDecode<UserPayload>(token);

    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
};

const getInitialAuthState = (): AuthState => {
  const storeToken = sessionStorage.getItem("token");
  if (!storeToken) {
    return { status: "not-authenticated", token: null, user: null };
  }
  const validUser = decodeAndValidateToken(storeToken);
  if (validUser) {
    return { status: "authenticated", token: storeToken, user: validUser };
  } else {
    sessionStorage.removeItem("token");
    return { status: "not-authenticated", token: null, user: null };
  }
};
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [authState, setAuthState] = useState<AuthState>(getInitialAuthState);

  const login = (newToken: string) => {
    const validUser = decodeAndValidateToken(newToken);
    if (!validUser) {
      logout();
      return;
    }
    sessionStorage.setItem("token", newToken);
    setAuthState({
      status: "authenticated",
      token: newToken,
      user: validUser,
    });
  };

  const logout = () => {
    sessionStorage.removeItem("token");
    setAuthState({ status: "not-authenticated", token: null, user: null });
  };

  const hasPermission = (permission: string): boolean => {
    return authState.user?.permisos.includes(permission) ?? false;
  };

  const hasRole = (roles: RolesUsuario): boolean => {
    if (!authState.user?.rol) return false;
    return Array.isArray(roles)
      ? roles.includes(authState.user.rol)
      : authState.user.rol === roles;
  };

  return (
    <AuthContext.Provider
      value={{
        hasPermission,
        hasRole,
        login,
        logout,
        status: authState.status,
        token: authState.token,
        user: authState.user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
