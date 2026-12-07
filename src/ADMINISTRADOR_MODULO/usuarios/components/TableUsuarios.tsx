import {
  AlertCircle,
  Ban,
  Pencil,
  ShieldCheck,
  ShieldClose,
  ShieldQuestion,
  Trash2,
  UserCheck,
  UserX,
} from "lucide-react";
import type { Usuario } from "../interfaces/ResponseFilterUsuarios.interface";
import { formatFechaToDDMMAAAA } from "../../../functionsAux/formats";

interface Props {
  isFetching: boolean;
  isPending: boolean;
  usuarios: Usuario[];
  error: Error | null;
  isError: boolean;
  onEdit?: (usuario: Usuario) => void;
  onToggleStatus?: (usuario: Usuario) => void;
  onDelete?: (usuario: Usuario) => void;
  onSuspend?: (usuario: Usuario) => void;
}

export const TableUsuarios = ({
  isFetching,
  isPending,
  usuarios,
  error,
  isError,
  onEdit,
  onToggleStatus,
  onDelete,
  onSuspend,
}: Props) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr className="bg-[#F8F9FD] text-slate-500 text-xs font-semibold border-b border-slate-100">
            <th className="py-3 px-4 sm:px-6">Usuario</th>
            <th className="py-3 px-4 sm:px-6">Nombre</th>
            <th className="py-3 px-4 sm:px-6">Correo</th>
            <th className="py-3 px-4 sm:px-6">Rol</th>
            <th className="py-3 px-4 sm:px-6">Estatus</th>
            <th className="py-3 px-4 sm:px-6">Última actualización</th>
            <th className="py-3 px-4 sm:px-6 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody
          className={`divide-y divide-slate-100 text-sm transition-opacity ${isFetching ? "opacity-50" : "opacity-100"}`}
        >
          {isError ? (
            <tr>
              <td colSpan={7} className="py-8 px-4 text-center">
                <div className="inline-flex items-center gap-2 text-red-600 bg-red-50 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>
                    {error?.message || "Ha ocurrido un error inesperado."}
                  </span>
                </div>
              </td>
            </tr>
          ) : isPending ? (
            <tr>
              <td colSpan={7} className="py-8 text-center text-slate-400">
                Cargando usuarios...
              </td>
            </tr>
          ) : usuarios.length === 0 ? (
            <tr>
              <td colSpan={7} className="py-8 text-center text-slate-400">
                No se encontraron usuarios.
              </td>
            </tr>
          ) : (
            usuarios.map((usuario: Usuario) => {
              const esActivo = usuario.estatus === "ACTIVO";
              const esSuspendido = usuario.estatus === "SUSPENDIDO";

              return (
                <tr
                  key={usuario.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="py-3 px-4 sm:px-6 font-medium text-slate-800">
                    {usuario.usuario}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-slate-600">
                    {usuario.nombre} {usuario.apellido}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-slate-600">
                    {usuario.correo}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-slate-600 capitalize">
                    {usuario.rol.toLowerCase()}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-slate-600">
                    <span
                      title={usuario.estatus.toLowerCase()}
                      className="inline-flex"
                    >
                      {esActivo ? (
                        <ShieldCheck className="w-6 h-6 text-emerald-500" />
                      ) : usuario.estatus === "INACTIVO" ? (
                        <ShieldClose className="w-6 h-6 text-red-500" />
                      ) : (
                        <ShieldQuestion className="w-6 h-6 text-amber-500" />
                      )}
                    </span>
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-slate-500">
                    {formatFechaToDDMMAAAA(usuario.updatedAt)}
                  </td>

                  {/* Columna de Acciones */}
                  <td className="py-3 px-4 sm:px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      {/* Editar */}
                      <button
                        type="button"
                        onClick={() => onEdit?.(usuario)}
                        title="Editar usuario"
                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>

                      {/* Activar / Desactivar */}
                      <button
                        type="button"
                        onClick={() => onToggleStatus?.(usuario)}
                        title={
                          esActivo ? "Desactivar usuario" : "Activar usuario"
                        }
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                          esActivo
                            ? "text-slate-400 hover:text-amber-600 hover:bg-amber-50"
                            : "text-slate-400 hover:text-emerald-600 hover:bg-emerald-50"
                        }`}
                      >
                        {esActivo ? (
                          <UserX className="w-4 h-4" />
                        ) : (
                          <UserCheck className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onSuspend?.(usuario)}
                        disabled={esSuspendido}
                        title={
                          esSuspendido
                            ? "Usuario ya suspendido"
                            : "Suspender usuario"
                        }
                        aria-label="Suspender usuario"
                        className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 disabled:opacity-35 disabled:pointer-events-none rounded-lg transition-colors cursor-pointer"
                      >
                        <Ban className="w-4 h-4" />
                      </button>

                      {/* Eliminar */}
                      <button
                        type="button"
                        onClick={() => onDelete?.(usuario)}
                        title="Eliminar usuario"
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};
