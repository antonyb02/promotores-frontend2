// auth/components/TaquillaRouteGuards.tsx
import { Navigate, Outlet } from "react-router";
import { useAuthTaquilla } from "../context/taquilla/AuthTaquillaContext";

export const TaquillaPrivateRoute = () => {
  const { status } = useAuthTaquilla();

  if (status === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-600">
        Verificando sesión...
      </div>
    );
  }

  if (status !== "authenticated") {
    return <Navigate to="/ventas/login" replace />;
  }

  return <Outlet />;
};

export const TaquillaPublicRoute = () => {
  const { status } = useAuthTaquilla();

  if (status === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-600">
        Verificando sesión...
      </div>
    );
  }

  if (status === "authenticated") {
    return <Navigate to="/ventas" replace />;
  }

  return <Outlet />;
};
