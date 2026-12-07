// components/UsuarioPermisosCard.tsx
import type { UseFormRegister } from "react-hook-form";
import { Shield } from "lucide-react";
import { PERMISOS_DISPONIBLES } from "../data/usuarios.data";
import type { UsuarioSchemaType } from "../zod/usuario.schema.zod";

interface Props {
  register: UseFormRegister<UsuarioSchemaType>;
  onSelectAll?: () => void;
  onClearAll?: () => void;
}

export const UsuarioPermisosCard = ({
  register,
  onSelectAll,
  onClearAll,
}: Props) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200/70 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-indigo-600" />
          <h2 className="text-sm sm:text-base font-bold text-slate-800">
            Permisos del Sistema
          </h2>
        </div>

        {/* Acciones rápidas */}
        <div className="flex items-center gap-3 text-xs font-semibold">
          {onSelectAll && (
            <button
              type="button"
              onClick={onSelectAll}
              className="text-indigo-600 hover:text-indigo-700 cursor-pointer"
            >
              Marcar todos
            </button>
          )}
          {onClearAll && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Limpiar
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {PERMISOS_DISPONIBLES.map((permiso) => (
          <label
            key={permiso.id}
            className="flex items-start gap-3 p-3 rounded-lg border border-slate-200/80 hover:border-indigo-300 hover:bg-slate-50/60 transition cursor-pointer select-none"
          >
            <input
              type="checkbox"
              value={permiso.id}
              {...register("permisos")}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            />
            <div>
              <p className="text-sm font-medium text-slate-800 leading-tight">
                {permiso.label}
              </p>
              <span className="text-xs text-slate-400">{permiso.id}</span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};
