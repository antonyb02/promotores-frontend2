import {
  AlertCircle,
  Ban,
  Pencil,
  Power,
  PowerOff,
  ShieldCheck,
  ShieldClose,
  ShieldQuestion,
  Trash2,
} from "lucide-react";
import { formatFechaToDDMMAAAA } from "../../../functionsAux/formats";
import type { Sorteo } from "../interfaces/ResponseFilterSorteos.interface";

interface Props {
  isFetching: boolean;
  isPending: boolean;
  sorteos: Sorteo[];
  error: Error | null;
  isError: boolean;
  onEdit?: (sorteo: Sorteo) => void;
  onToggleStatus?: (sorteo: Sorteo) => void;
  onDelete?: (sorteo: Sorteo) => void;
  onSuspend?: (sorteo: Sorteo) => void;
}

export const TableSorteos = ({
  isFetching,
  isPending,
  sorteos,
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
            <th className="py-3 px-4 sm:px-6">Sorteo</th>
            <th className="py-3 px-4 sm:px-6">Hora</th>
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
              <td colSpan={5} className="py-8 px-4 text-center">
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
              <td colSpan={5} className="py-8 text-center text-slate-400">
                Cargando sorteos...
              </td>
            </tr>
          ) : sorteos.length === 0 ? (
            <tr>
              <td colSpan={5} className="py-8 text-center text-slate-400">
                No se encontraron sorteos.
              </td>
            </tr>
          ) : (
            sorteos.map((sorteo: Sorteo) => {
              const esActivo = sorteo.estatus === "ACTIVO";
              const esSuspendido = sorteo.estatus === "SUSPENDIDO";

              return (
                <tr
                  key={sorteo.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="py-3 px-4 sm:px-6 text-slate-600">
                    {sorteo.nombreSorteo}
                  </td>
                  <td className="py-3 px-4 sm:px-6 font-mono font-medium text-slate-700">
                    {sorteo.horaSorteo}
                  </td>

                  <td className="py-3 px-4 sm:px-6 text-slate-600">
                    <span
                      title={sorteo.estatus.toLowerCase()}
                      className="inline-flex"
                    >
                      {esActivo ? (
                        <ShieldCheck className="w-6 h-6 text-emerald-500" />
                      ) : sorteo.estatus === "INACTIVO" ? (
                        <ShieldClose className="w-6 h-6 text-red-500" />
                      ) : (
                        <ShieldQuestion className="w-6 h-6 text-amber-500" />
                      )}
                    </span>
                  </td>
                  <td className="py-3 px-4 sm:px-6 text-slate-500">
                    {formatFechaToDDMMAAAA(sorteo.updatedAt)}
                  </td>

                  {/* Columna de Acciones */}
                  <td className="py-3 px-4 sm:px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      {/* Editar */}
                      <button
                        type="button"
                        onClick={() => onEdit?.(sorteo)}
                        title="Editar sorteo"
                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>

                      {/* Activar / Desactivar */}
                      <button
                        type="button"
                        onClick={() => onToggleStatus?.(sorteo)}
                        title={
                          esActivo ? "Desactivar sorteo" : "Activar sorteo"
                        }
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                          esActivo
                            ? "text-slate-400 hover:text-amber-600 hover:bg-amber-50"
                            : "text-slate-400 hover:text-emerald-600 hover:bg-emerald-50"
                        }`}
                      >
                        {esActivo ? (
                          <PowerOff className="w-4 h-4" />
                        ) : (
                          <Power className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onSuspend?.(sorteo)}
                        disabled={esSuspendido}
                        title={
                          esSuspendido
                            ? "Sorteo ya suspendido"
                            : "Suspender sorteo"
                        }
                        aria-label="Suspender sorteo"
                        className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 disabled:opacity-35 disabled:pointer-events-none rounded-lg transition-colors cursor-pointer"
                      >
                        <Ban className="w-4 h-4" />
                      </button>

                      {/* Eliminar */}
                      <button
                        type="button"
                        onClick={() => onDelete?.(sorteo)}
                        title="Eliminar sorteo"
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
