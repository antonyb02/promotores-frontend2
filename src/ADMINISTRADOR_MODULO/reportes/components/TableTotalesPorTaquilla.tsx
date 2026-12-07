// components/TableTotalesPorTaquilla.tsx
import { AlertCircle, Eye, Store } from "lucide-react";
import { TablePagination } from "../../../share/components/TablePagination";
import type { Monedas } from "../../../interfaces/generales.interface";
import type { ResumenTaquillaItem } from "../interface/ResponseReporteAdmin.interface";
import type { ResumenMoneda } from "../../../TAQUILLAS_MODULO/reportes/interfaces/ResponseListasTaquillaReporte.interface";
import { getSimboloMoneda } from "../../../data/monedas.data";

interface Props {
  monedaActiva: Monedas;
  etiquetaMoneda: string;
  taquillas: ResumenTaquillaItem[];
  resumenMoneda?: ResumenMoneda;
  currentPage: number;
  totalPages: number;
  totalItemsGeneral: number;
  itemsPerPage: number;
  isPending: boolean;
  isFetching: boolean;
  isError: boolean;
  error: Error | null;
  onSelectTaquilla: (taquilla: ResumenTaquillaItem) => void;
  onPageChange: (newPage: number) => void;
}

export const TableTotalesPorTaquilla = ({
  monedaActiva,
  etiquetaMoneda,
  taquillas,
  resumenMoneda,
  currentPage,
  totalPages,
  totalItemsGeneral,
  itemsPerPage,
  isPending,
  isFetching,
  isError,
  error,
  onSelectTaquilla,
  onPageChange,
}: Props) => {
  const simbolo = getSimboloMoneda(monedaActiva);
  const totalMontoFijo = Number(resumenMoneda?.totalMonto ?? 0);
  const totalListasFijo = resumenMoneda?.cantidadListas ?? 0;

  return (
    <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs overflow-hidden flex flex-col justify-between">
      <div>
        {/* Cabecera */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 bg-[#F8F9FD]/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#B8C6F8]/40 text-indigo-800">
              <Store className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-800">
                Totales por Taquilla en {etiquetaMoneda} ({monedaActiva})
              </h2>
              <p className="text-xs text-slate-400">
                Haz clic en una taquilla para ver el desglose de sus listas.
              </p>
            </div>
          </div>

          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200/70">
            Total Listas ({monedaActiva}): {totalListasFijo}
          </span>
        </div>

        {/* Tabla Responsive */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-[#F8F9FD] text-slate-500 text-xs font-semibold border-b border-slate-100">
                <th className="py-3 px-4 sm:px-6">ID Taquilla</th>
                <th className="py-3 px-4 sm:px-6">Taquilla</th>
                <th className="py-3 px-4 sm:px-6 text-center">
                  Listas Generadas
                </th>
                <th className="py-3 px-4 sm:px-6 text-right">
                  Total Vendido ({monedaActiva})
                </th>
                <th className="py-3 px-4 sm:px-6 text-right">Detalle</th>
              </tr>
            </thead>
            <tbody
              className={`divide-y divide-slate-100 text-sm transition-opacity ${
                isFetching ? "opacity-50" : "opacity-100"
              }`}
            >
              {isError ? (
                <tr>
                  <td colSpan={5} className="py-8 px-4 text-center">
                    <div className="inline-flex items-center gap-2 text-red-600 bg-red-50 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>
                        {error?.message || "Error al cargar el reporte."}
                      </span>
                    </div>
                  </td>
                </tr>
              ) : isPending ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400">
                    Cargando totales por taquilla...
                  </td>
                </tr>
              ) : taquillas.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400">
                    No hay movimientos de taquillas en {monedaActiva} con estos
                    filtros.
                  </td>
                </tr>
              ) : (
                taquillas.map((item) => (
                  <tr
                    key={`${item.taquillaId}-${item.moneda}`}
                    onClick={() => onSelectTaquilla(item)}
                    className="hover:bg-indigo-50/40 transition-colors cursor-pointer group"
                  >
                    <td className="py-3 px-4 sm:px-6 font-mono font-semibold text-slate-600">
                      #{item.taquillaId}
                    </td>
                    <td className="py-3 px-4 sm:px-6">
                      <p className="font-bold text-slate-800 group-hover:text-indigo-700 transition-colors">
                        {item.nombreTaquilla}
                      </p>
                      {item.usuarioTaquilla && (
                        <p className="text-[11px] text-slate-400">
                          @{item.usuarioTaquilla}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-center">
                      <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                        {item.cantidadListas}{" "}
                        {item.cantidadListas === 1 ? "lista" : "listas"}
                      </span>
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-right font-bold text-base text-slate-900">
                      {Number(item.totalMonto).toFixed(2)} {simbolo}
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectTaquilla(item);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 group-hover:bg-indigo-100 rounded-lg transition cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Ver listas
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pie Fijo con Totales Globales (NO cambia al paginar) */}
      <div>
        <div className="px-4 sm:px-6 py-3 bg-[#F8F9FD] border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-medium text-slate-600">
            Total Listas ({monedaActiva}):{" "}
            <strong className="text-slate-900">{totalListasFijo}</strong>
          </span>
          <span className="font-semibold text-slate-800">
            Total Global ({monedaActiva}):{" "}
            <strong className="text-base font-bold text-indigo-700">
              {totalMontoFijo.toFixed(2)} {simbolo}
            </strong>
          </span>
        </div>

        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItemsGeneral}
          itemsPerPage={itemsPerPage}
          onPageChange={onPageChange}
        />
      </div>
    </div>
  );
};
