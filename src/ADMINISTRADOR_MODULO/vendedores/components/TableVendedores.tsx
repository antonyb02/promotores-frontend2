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
import { formatFechaToDDMMAAAA } from "../../../functionsAux/formats";
import type { Vendedor } from "../interfaces/ResponseFilterVendedores.interface";

interface Props {
  isFetching: boolean;
  isPending: boolean;
  vendedores: Vendedor[];
  error: Error | null;
  isError: boolean;
  onEdit?: (vendedor: Vendedor) => void;
  onToggleStatus?: (vendedor: Vendedor) => void;
  onDelete?: (vendedor: Vendedor) => void;
  onSuspend?: (vendedor: Vendedor) => void;
}

export const TableVendedores = ({
  isFetching,
  isPending,
  vendedores,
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
            <th className="py-3 px-4 sm:px-6">Nombre</th>
            <th className="py-3 px-4 sm:px-6">Cedula</th>
            <th className="py-3 px-4 sm:px-6">Telefono</th>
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
              <td colSpan={6} className="py-8 px-4 text-center">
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
              <td colSpan={6} className="py-8 text-center text-slate-400">
                Cargando vendedores...
              </td>
            </tr>
          ) : vendedores.length === 0 ? (
            <tr>
              <td colSpan={6} className="py-8 text-center text-slate-400">
                No se encontraron vendedores.
              </td>
            </tr>
          ) : (
            vendedores.map((vendedor: Vendedor) => {
              const esActivo = vendedor.estatus === "ACTIVO";
              const esSuspendido = vendedor.estatus === "SUSPENDIDO";

              return (
                <tr
                  key={vendedor.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="py-3 px-4 sm:px-6 text-slate-600">
                    {vendedor.nombre}
                  </td>
                  <td className="py-3 px-4 sm:px-6 font-medium text-slate-800">
                    {vendedor.tipoCedula} - {vendedor.cedula}
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-slate-600">
                    {vendedor.telefono}
                  </td>

                  <td className="py-3 px-4 sm:px-6 text-slate-600">
                    <span
                      title={vendedor.estatus.toLowerCase()}
                      className="inline-flex"
                    >
                      {esActivo ? (
                        <ShieldCheck className="w-6 h-6 text-emerald-500" />
                      ) : vendedor.estatus === "INACTIVO" ? (
                        <ShieldClose className="w-6 h-6 text-red-500" />
                      ) : (
                        <ShieldQuestion className="w-6 h-6 text-amber-500" />
                      )}
                    </span>
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-slate-500">
                    {formatFechaToDDMMAAAA(vendedor.updatedAt)}
                  </td>

                  {/* Columna de Acciones */}
                  <td className="py-3 px-4 sm:px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      {/* Editar */}
                      <button
                        type="button"
                        onClick={() => onEdit?.(vendedor)}
                        title="Editar vendedor"
                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>

                      {/* Activar / Desactivar */}
                      <button
                        type="button"
                        onClick={() => onToggleStatus?.(vendedor)}
                        title={
                          esActivo ? "Desactivar vendedor" : "Activar vendedor"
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
                        onClick={() => onSuspend?.(vendedor)}
                        disabled={esSuspendido}
                        title={
                          esSuspendido
                            ? "Vendedor ya suspendido"
                            : "Suspender vendedor"
                        }
                        aria-label="Suspender vendedor"
                        className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 disabled:opacity-35 disabled:pointer-events-none rounded-lg transition-colors cursor-pointer"
                      >
                        <Ban className="w-4 h-4" />
                      </button>

                      {/* Eliminar */}
                      <button
                        type="button"
                        onClick={() => onDelete?.(vendedor)}
                        title="Eliminar vendedor"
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
