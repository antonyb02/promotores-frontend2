import type { LucideIcon } from "lucide-react";
import { NavLink } from "react-router";

interface ButtonSidebarProps {
  id: string; // Aquí va la ruta, ej: "/dashboard" o "/dashboard/usuarios"
  label: string;
  onCloseMobile?: () => void; // Solo para cerrar el menú en móvil al hacer clic
  icon: LucideIcon;
}

export const ButtonSidebar = ({
  id,
  label,
  onCloseMobile,
  icon: Icon,
}: ButtonSidebarProps) => {
  return (
    <NavLink
      to={id}
      onClick={onCloseMobile}
      className={({ isActive }) =>
        `w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
          isActive
            ? "bg-[#C4D0FA]/60 text-indigo-950 font-semibold"
            : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            className={`w-4 h-4 shrink-0 ${
              isActive ? "text-indigo-700" : "text-slate-400"
            }`}
          />
          {label}
        </>
      )}
    </NavLink>
  );
};
