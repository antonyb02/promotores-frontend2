import { useState, type ReactNode } from "react";
import {
  AuthTaquillaContext,
  type AuthTaquillaStatus,
  type TaquillaPayload,
} from "./AuthTaquillaContext";
import { jwtDecode } from "jwt-decode";

interface AuthProviderProps {
  children: ReactNode;
}
interface AuthTaquillaState {
  status: AuthTaquillaStatus;
  token: string | null;
  user: TaquillaPayload | null;
}

const decodeAndValidateTokenTaquilla = (
  token: string,
): TaquillaPayload | null => {
  try {
    const decoded = jwtDecode<TaquillaPayload>(token);

    if (decoded.tipo !== "TAQUILLA") return null;

    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
};

const getInitialAuthState = (): AuthTaquillaState => {
  const storeToken = sessionStorage.getItem("tokenTaquilla");
  if (!storeToken) {
    return { status: "not-authenticated", token: null, user: null };
  }
  const validUser = decodeAndValidateTokenTaquilla(storeToken);
  if (validUser) {
    return { status: "authenticated", token: storeToken, user: validUser };
  } else {
    sessionStorage.removeItem("tokenTaquilla");
    return { status: "not-authenticated", token: null, user: null };
  }
};
export const AuthTaquillaProvider = ({ children }: AuthProviderProps) => {
  const [authState, setAuthState] =
    useState<AuthTaquillaState>(getInitialAuthState);

  const login = (newToken: string) => {
    const validUser = decodeAndValidateTokenTaquilla(newToken);
    if (!validUser) {
      logout();
      return;
    }
    sessionStorage.setItem("tokenTaquilla", newToken);
    setAuthState({
      status: "authenticated",
      token: newToken,
      user: validUser,
    });
  };

  const logout = () => {
    sessionStorage.removeItem("tokenTaquilla");
    setAuthState({ status: "not-authenticated", token: null, user: null });
  };

  return (
    <AuthTaquillaContext.Provider
      value={{
        login,
        logout,
        status: authState.status,
        token: authState.token,
        user: authState.user,
      }}
    >
      {children}
    </AuthTaquillaContext.Provider>
  );
};
