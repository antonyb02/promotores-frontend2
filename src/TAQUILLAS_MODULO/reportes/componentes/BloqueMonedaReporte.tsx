// componentes/BloqueMonedaReporte.tsx
import { AlertCircle, Coins, ShieldCheck, ShieldClose } from "lucide-react";
import { TablePagination } from "../../../share/components/TablePagination";
import { formatFechaToDDMMAAAA } from "../../../functionsAux/formats";
import type {
  Lista,
  ResumenMoneda,
} from "../interfaces/ResponseListasTaquillaReporte.interface";
import type { Monedas } from "../../../interfaces/generales.interface";
import { getSimboloMoneda } from "../../../data/monedas.data";

interface Props {
  monedaActiva: Monedas;
  etiquetaMoneda: string;
  listas: Lista[];
  resumenMoneda?: ResumenMoneda;
  currentPage: number;
  totalPages: number;
  totalItemsGeneral: number;
  itemsPerPage: number;
  isPending: boolean;
  isFetching: boolean;
  isError: boolean;
  error: Error | null;
  onPageChange: (newPage: number) => void;
}

export const BloqueMonedaReporte = ({
  monedaActiva,
  etiquetaMoneda,
  listas,
  resumenMoneda,
  currentPage,
  totalPages,
  totalItemsGeneral,
  itemsPerPage,
  isPending,
  isFetching,
  isError,
  error,
  onPageChange,
}: Props) => {
  const simbolo = getSimboloMoneda(monedaActiva);
  const totalMontoFijo = Number(resumenMoneda?.totalMonto ?? 0);
  const cantidadListasFija = resumenMoneda?.cantidadListas ?? 0;

  return (
    <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs overflow-hidden flex flex-col justify-between">
      <div>
        {/* Cabecera de la Moneda */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700">
              <Coins className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-800">
                Detalle en {etiquetaMoneda} ({monedaActiva})
              </h2>
              <p className="text-xs text-slate-400">
                Mostrando registros de {monedaActiva} en la página {currentPage}
                .
              </p>
            </div>
          </div>

          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70">
            Total en {monedaActiva}: {cantidadListasFija}{" "}
            {cantidadListasFija === 1 ? "lista" : "listas"}
          </span>
        </div>

        {/* Tabla Responsive */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-[#F8F9FD] text-slate-500 text-xs font-semibold border-b border-slate-100">
                <th className="py-3 px-4 sm:px-6">ID</th>
                <th className="py-3 px-4 sm:px-6">Título</th>
                <th className="py-3 px-4 sm:px-6">Sorteo</th>
                <th className="py-3 px-4 sm:px-6">Vendedor</th>
                <th className="py-3 px-4 sm:px-6">Letra</th>
                <th className="py-3 px-4 sm:px-6">Monto</th>
                <th className="py-3 px-4 sm:px-6">Estatus</th>
                <th className="py-3 px-4 sm:px-6">Fecha</th>
              </tr>
            </thead>
            <tbody
              className={`divide-y divide-slate-100 text-sm transition-opacity ${
                isFetching ? "opacity-50" : "opacity-100"
              }`}
            >
              {isError ? (
                <tr>
                  <td colSpan={8} className="py-8 px-4 text-center">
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
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    Cargando listas...
                  </td>
                </tr>
              ) : listas.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No hay listas en {monedaActiva} en esta página con los
                    filtros actuales.
                  </td>
                </tr>
              ) : (
                listas.map((item) => {
                  const esActiva = item.estatus === "ACTIVO";

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="py-3 px-4 sm:px-6 font-mono font-semibold text-slate-700">
                        #{item.id}
                      </td>
                      <td className="py-3 px-4 sm:px-6 font-medium text-slate-800">
                        {item.titulo}
                      </td>
                      <td className="py-3 px-4 sm:px-6 text-slate-600">
                        {item.sorteo.nombreSorteo}{" "}
                        <span className="text-xs text-slate-400">
                          ({item.sorteo.horaSorteo})
                        </span>
                      </td>
                      <td className="py-3 px-4 sm:px-6 text-slate-600">
                        <div>{item.vendedor.nombre}</div>
                        <div className="text-[11px] text-slate-400">
                          {item.vendedor.tipoCedula}-{item.vendedor.cedula}
                        </div>
                      </td>
                      <td className="py-3 px-4 sm:px-6">
                        <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-md font-mono font-bold text-xs bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {item.letra}
                        </span>
                      </td>
                      <td className="py-3 px-4 sm:px-6 font-semibold text-slate-900">
                        {Number(item.monto).toFixed(2)} {simbolo}
                      </td>
                      <td className="py-3 px-4 sm:px-6">
                        <span
                          title={item.estatus.toLowerCase()}
                          className="inline-flex items-center gap-1 text-xs font-medium"
                        >
                          {esActiva ? (
                            <>
                              <ShieldCheck className="w-5 h-5 text-emerald-500" />
                              <span className="text-emerald-700">Activa</span>
                            </>
                          ) : (
                            <>
                              <ShieldClose className="w-5 h-5 text-rose-500" />
                              <span className="text-rose-700">Anulada</span>
                            </>
                          )}
                        </span>
                      </td>
                      <td className="py-3 px-4 sm:px-6 text-slate-500">
                        {formatFechaToDDMMAAAA(item.createdAt)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pie Fijo con Totales de la Moneda (NO cambia al paginar) */}
      <div>
        <div className="px-4 sm:px-6 py-3 bg-emerald-50/70 border-t border-emerald-100 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-medium text-slate-600">
            Total registros ({monedaActiva}):{" "}
            <strong className="text-slate-900">{cantidadListasFija}</strong>
          </span>
          <span className="font-semibold text-emerald-950">
            Total Acumulado ({monedaActiva}):{" "}
            <strong className="text-base font-bold text-emerald-700">
              {totalMontoFijo.toFixed(2)} {simbolo}
            </strong>
          </span>
        </div>

        {/* Paginación que solo altera el detalle */}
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
