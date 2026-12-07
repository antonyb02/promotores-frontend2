import { LogOut, Menu, Search, X } from "lucide-react";
import { menuItems } from "../data/dataDashboard";
import { useState } from "react";
import { Outlet, useLocation } from "react-router";
import { ButtonSidebar } from "./components/ButtonSidebar";
import { useAuth } from "../../../auth/context/AuthContext";
import type { RolesUsuario } from "../../../interfaces/usuarios.interface";

export const DashboardLayout = () => {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { hasPermission, hasRole, logout, user } = useAuth();
  const itemsFiltrados = menuItems.filter((item) => {
    if (hasRole("SUPERADMIN")) return true;

    if (item.requiredRole && !hasRole(item.requiredRole as RolesUsuario))
      return false;
    if (item.requiredPermission && !hasPermission(item.requiredPermission))
      return false;
    return true;
  });

  return (
    <div className="min-h-screen flex bg-[#F4F6FC] text-slate-800 font-sans">
      {/* Overlay oscuro para móvil cuando el menú está abierto */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar (Fijo en escritorio, deslizable en móvil) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200/70 flex flex-col justify-between transform transition-transform duration-200 ease-in-out md:static md:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Logo Header */}
          <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 overflow-hidden rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center font-bold text-xs text-red-600 shrink-0">
                <img
                  src="/conga-logo.jpg"
                  className="w-full h-full object-cover"
                  width={50}
                  alt=""
                />
              </div>
              <span className="font-bold text-slate-800 tracking-tight text-sm truncate">
                Administrativo promotores
              </span>
            </div>
            {/* Botón cerrar en móvil */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg md:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navegación */}
          <nav className="p-4 space-y-1">
            {itemsFiltrados.map((item) => (
              <ButtonSidebar
                key={item.id}
                id={item.id}
                icon={item.icon}
                label={item.label}
                onCloseMobile={() => setMobileMenuOpen(false)}
              />
            ))}
          </nav>
        </div>

        {/* Footer del Sidebar */}
        <div className="p-4 border-t border-slate-100">
          <div className="bg-[#F4F6FC] rounded-xl p-3 mb-3">
            <p className="text-xs font-semibold text-slate-700">
              ERPBancaStake
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              v1.0.4 • Sistema Activo
            </p>
          </div>
          <button
            onClick={() => {
              logout();
            }}
            className="cursor-pointer w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm font-medium text-slate-500 hover:text-rose-600 hover:bg-rose-50/60 transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Contenedor Principal (min-w-0 evita desbordamientos horizontales) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/70 px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-20">
          <div className="flex items-center gap-3 flex-1">
            {/* Botón hamburguesa móvil */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg md:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Buscador adaptable */}
            {pathname !== "/dashboard" && (
              <div className="relative w-full max-w-xs">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar..."
                  className="w-full pl-9 pr-3 py-1.5 bg-[#F4F6FC] border border-transparent focus:border-[#B8C6F8] focus:bg-white rounded-lg text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all"
                />
              </div>
            )}
          </div>

          {/* Perfil y Notificaciones */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#C4D0FA] text-indigo-900 font-semibold text-xs flex items-center justify-center shrink-0">
                {user?.usuario?.slice(0, 2).toUpperCase() ?? "CG"}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold text-slate-800">
                  {user?.usuario ?? "Cargando"}
                </p>
                <p className="text-[11px] text-slate-400">{user?.rol}</p>
              </div>
            </div>
          </div>
        </header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
