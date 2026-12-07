import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";
import type { RolesUsuario } from "../../interfaces/usuarios.interface";

interface PrivateRouteProps {
  requiredPermission?: string;
  allowedRoles?: RolesUsuario;
}

export const PrivateRoute = ({
  requiredPermission,
  allowedRoles,
}: PrivateRouteProps) => {
  const { status, hasPermission, hasRole } = useAuth();

  if (status === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-600">
        Verificando sesión...
      </div>
    );
  }

  // 1. Primera barrera obligatoria: estar autenticado
  if (status !== "authenticated") {
    return <Navigate to="/login" replace />;
  }

  // 2. Segunda barrera: pase libre si es SUPERADMIN
  if (hasRole("SUPERADMIN")) {
    return <Outlet />;
  }

  // 3. Tercera barrera: validar rol y permiso específicos
  if (allowedRoles && !hasRole(allowedRoles)) {
    return <Navigate to="/no-autorizado" replace />;
  }

  if (requiredPermission && !hasPermission(requiredPermission)) {
    return <Navigate to="/no-autorizado" replace />;
  }

  return <Outlet />;
};

export const PublicRoute = () => {
  const { status } = useAuth();

  if (status === "checking") return null;

  return status === "authenticated" ? (
    <Navigate to="/dashboard" replace />
  ) : (
    <Outlet />
  );
};
