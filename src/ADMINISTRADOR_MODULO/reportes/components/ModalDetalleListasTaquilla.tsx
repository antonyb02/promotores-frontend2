// components/ModalDetalleListasTaquilla.tsx
import { ShieldCheck, ShieldClose, Store, X } from "lucide-react";
import { TablePagination } from "../../../share/components/TablePagination";
import { formatFechaToDDMMAAAA } from "../../../functionsAux/formats";

import type { Monedas } from "../../../interfaces/generales.interface";
import type {
  FiltrosReporteAdmin,
  ResumenTaquillaItem,
} from "../interface/ResponseReporteAdmin.interface";
import type { Lista } from "../../../TAQUILLAS_MODULO/reportes/interfaces/ResponseListasTaquillaReporte.interface";
import { getSimboloMoneda } from "../../../data/monedas.data";

interface Props {
  taquilla: ResumenTaquillaItem | null;
  monedaActiva: Monedas;
  filtrosAplicados: FiltrosReporteAdmin;
  onClose: () => void;
  // Propiedades que conectaremos a tu hook de consulta del detalle por taquilla:
  listasDetalle: Lista[];
  totalRegistros: number;
  totalPages: number;
  page: number;
  isLoading: boolean;
  onPageChange: (newPage: number) => void;
}

export const ModalDetalleListasTaquilla = ({
  taquilla,
  monedaActiva,
  onClose,
  listasDetalle,
  totalRegistros,
  totalPages,
  page,
  isLoading,
  onPageChange,
}: Props) => {
  if (!taquilla) return null;

  const simbolo = getSimboloMoneda(monedaActiva);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/50 backdrop-blur-xs">
      <div
        className="bg-white w-full max-w-4xl rounded-xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
      >
        {/* Cabecera del Modal */}
        <div className="px-5 py-4 bg-[#F8F9FD] border-b border-slate-200/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#B8C6F8]/50 text-indigo-900">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Desglose: {taquilla.nombreTaquilla}
              </h3>
              <p className="text-xs text-slate-500">
                Listas registradas en{" "}
                <span className="font-semibold text-indigo-700">
                  {monedaActiva}
                </span>{" "}
                • Total:{" "}
                <strong className="text-slate-800">
                  {Number(taquilla.totalMonto).toFixed(2)} {simbolo}
                </strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-lg transition cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabla Scrolleable de Listas */}
        <div className="overflow-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead className="sticky top-0 bg-[#F8F9FD] z-10">
              <tr className="text-slate-500 text-xs font-semibold border-b border-slate-200/70">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Título</th>
                <th className="py-3 px-4">Sorteo</th>
                <th className="py-3 px-4">Vendedor</th>
                <th className="py-3 px-4">Letra</th>
                <th className="py-3 px-4">Monto</th>
                <th className="py-3 px-4">Estatus</th>
                <th className="py-3 px-4">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-400">
                    Cargando listas de {taquilla.nombreTaquilla}...
                  </td>
                </tr>
              ) : listasDetalle.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-400">
                    No se encontraron listas para esta taquilla.
                  </td>
                </tr>
              ) : (
                listasDetalle.map((lista) => {
                  const esActiva = lista.estatus === "ACTIVO";
                  return (
                    <tr
                      key={lista.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-2.5 px-4 font-mono font-semibold text-slate-700">
                        #{lista.id}
                      </td>
                      <td className="py-2.5 px-4 font-medium text-slate-800">
                        {lista.titulo}
                      </td>
                      <td className="py-2.5 px-4 text-slate-600">
                        {lista.sorteo.nombreSorteo} ({lista.sorteo.horaSorteo})
                      </td>
                      <td className="py-2.5 px-4 text-slate-600">
                        {lista.vendedor.nombre}
                      </td>
                      <td className="py-2.5 px-4">
                        <span className="px-2 py-0.5 rounded font-mono font-bold text-xs bg-indigo-50 text-indigo-700 border border-indigo-200">
                          {lista.letra}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-slate-900">
                        {Number(lista.monto).toFixed(2)} {simbolo}
                      </td>
                      <td className="py-2.5 px-4">
                        <span className="inline-flex items-center gap-1 text-xs font-medium">
                          {esActiva ? (
                            <>
                              <ShieldCheck className="w-4 h-4 text-emerald-500" />
                              <span className="text-emerald-700">Activa</span>
                            </>
                          ) : (
                            <>
                              <ShieldClose className="w-4 h-4 text-rose-500" />
                              <span className="text-rose-700">Anulada</span>
                            </>
                          )}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-slate-500 text-xs">
                        {formatFechaToDDMMAAAA(lista.createdAt)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Paginación del Modal */}
        <TablePagination
          currentPage={page}
          totalPages={totalPages}
          totalItems={totalRegistros}
          itemsPerPage={10}
          onPageChange={onPageChange}
        />
      </div>
    </div>
  );
};
