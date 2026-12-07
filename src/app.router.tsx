import { createBrowserRouter, Navigate } from "react-router";
import { LoginPage } from "./ADMINISTRADOR_MODULO/login/pages/LoginPage";
import DashboardPage from "./ADMINISTRADOR_MODULO/dashboard/pages/DashboardPage";
import { PrivateRoute, PublicRoute } from "./auth/components/RouteGuards";
import { DashboardLayout } from "./ADMINISTRADOR_MODULO/dashboard/layout/DashboardLayout";
import { UsuariosPage } from "./ADMINISTRADOR_MODULO/usuarios/pages/UsuariosPage";
import { UsuariosFormPage } from "./ADMINISTRADOR_MODULO/usuarios/pages/UsuariosFormPage";
import { TaquillasPage } from "./ADMINISTRADOR_MODULO/taquillas/pages/TaquillasPage";
import { TaquillasFormPage } from "./ADMINISTRADOR_MODULO/taquillas/pages/TaquillasFormPage";
import { VendedoresPage } from "./ADMINISTRADOR_MODULO/vendedores/pages/VendedoresPage";
import { VendedoresFormPage } from "./ADMINISTRADOR_MODULO/vendedores/pages/VendedoresFormPage";
import { SorteosFormPage } from "./ADMINISTRADOR_MODULO/sorteos/pages/SorteosFormPage";
import { SorteosPage } from "./ADMINISTRADOR_MODULO/sorteos/pages/SorteosPage";
import {
  TaquillaPrivateRoute,
  TaquillaPublicRoute,
} from "./auth/components/RouteTaquillaGuards";
import { LoginTaquillaPage } from "./TAQUILLAS_MODULO/login/pages/LoginTaquillaPage";
import { VentasLayout } from "./TAQUILLAS_MODULO/ventas/layout/VentasLayout";
import { ListasVentasPage } from "./TAQUILLAS_MODULO/ventas/pages/ListasVentasPage";
import { ReportesPage } from "./TAQUILLAS_MODULO/reportes/pages/ReportesPage";
import { ReportesAdminPage } from "./ADMINISTRADOR_MODULO/reportes/pages/ReportesAdminPage";

export const appRouter = createBrowserRouter([
  // 1. Rutas públicas (solo usuarios NO autenticados)
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
    ],
  },

  // 2. Rutas privadas generales (cualquier usuario autenticado)
  {
    element: <PrivateRoute />,
    children: [
      {
        path: "/",
        element: <DashboardLayout />,
        children: [
          {
            index: true, // Ruta: /
            element: <DashboardPage />,
          },
          // Rutas hijas que heredan el DashboardLayout pero piden rol/permiso:
          {
            element: (
              <PrivateRoute
                allowedRoles="ADMIN"
                requiredPermission="usuarios:leer"
              />
            ),
            children: [
              {
                path: "usuarios",
                element: <UsuariosPage />,
              }, // Ruta: /usuarios
              { path: "usuarios/:id", element: <UsuariosFormPage /> },
            ],
          },
          {
            element: (
              <PrivateRoute
                allowedRoles="ADMIN"
                requiredPermission="taquillas:leer"
              />
            ),
            children: [
              {
                path: "taquillas",
                element: <TaquillasPage />,
              }, // Ruta: /usuarios
              { path: "taquillas/:id", element: <TaquillasFormPage /> },
            ],
          },
          {
            element: (
              <PrivateRoute
                allowedRoles="ADMIN"
                requiredPermission="vendedores:leer"
              />
            ),
            children: [
              {
                path: "vendedores",
                element: <VendedoresPage tipo="ADMIN" />,
              }, // Ruta: /usuarios
              {
                path: "vendedores/:id",
                element: <VendedoresFormPage tipo="ADMIN" />,
              },
            ],
          },
          {
            element: (
              <PrivateRoute
                allowedRoles="ADMIN"
                requiredPermission="sorteos:leer"
              />
            ),
            children: [
              {
                path: "sorteos",
                element: <SorteosPage />,
              }, // Ruta: /usuarios
              { path: "sorteos/:id", element: <SorteosFormPage /> },
            ],
          },
          {
            element: (
              <PrivateRoute
                allowedRoles="ADMIN"
                requiredPermission="reportes:leer"
              />
            ),
            children: [
              {
                path: "reportes",
                element: <ReportesAdminPage />,
              }, // Ruta: /reportes
            ],
          },
        ],
      },
      {
        path: "/no-autorizado",
        element: (
          <div className="p-8 text-center">
            <h1 className="text-xl font-bold text-red-600">Acceso denegado</h1>
            <p className="text-slate-600">
              No tienes permisos para ver esta sección.
            </p>
          </div>
        ),
      },
    ],
  },

  {
    element: <TaquillaPublicRoute />,
    children: [
      {
        path: "/ventas/login",
        element: <LoginTaquillaPage />,
      },
    ],
  },

  // Rutas privadas de Taquilla
  {
    element: <TaquillaPrivateRoute />,
    children: [
      {
        path: "/ventas",
        element: <VentasLayout />, // O tu contenedor principal de ventas
        children: [
          { index: true, element: <ListasVentasPage /> },
          { path: "reportes", element: <ReportesPage /> },
          { path: "vendedores", element: <VendedoresPage tipo="TAQUILLA" /> },
          {
            path: "vendedores/:id",
            element: <VendedoresFormPage tipo="TAQUILLA" />,
          },
        ],
      },
    ],
  },

  // 3. Redirección para rutas desconocidas (404)
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
