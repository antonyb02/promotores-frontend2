// pages/ReportesTaquillaPage.tsx
import { useCallback, useMemo, useState } from "react";
import {
  FormFiltrosTaquilla,
  type FiltrosLateralesReporte,
} from "../componentes/FormFiltrosTaquilla";
import { BloqueMonedaReporte } from "../componentes/BloqueMonedaReporte";
import { useFilterVendedores } from "../../../ADMINISTRADOR_MODULO/vendedores/hooks/useFilterVendedores";
import type { Monedas } from "../../../interfaces/generales.interface";
import { useGetListasFilter } from "../hook/useGetListasFilter";
import { useGetSorteos } from "../../ventas/hooks/useGetSorteos";
import { MONEDAS_CONFIG } from "../../../data/monedas.data";

export const ReportesPage = () => {
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);
  const [monedaActiva, setMonedaActiva] = useState<Monedas>("BS");
  const [page, setPage] = useState(1);
  const limit = 10;

  const [filtros, setFiltros] = useState<FiltrosLateralesReporte>({
    sorteoId: "",
    vendedorId: "",
    estatus: "",
    fromFecha: "",
    toFecha: "",
    fromMonto: "",
    toMonto: "",
    titulo: "",
    letra: "",
  });

  // 1. Consulta principal de listas y resumen por monedas
  const { data, isPending, isFetching, isError, error } = useGetListasFilter({
    page,
    limit,
    ...filtros,
  });

  // 2. Catálogos para los selectores de filtros
  const { data: sorteosData } = useGetSorteos({ page: 1, limit: 100 });
  const { data: vendedoresData } = useFilterVendedores(
    { page: 1, limit: 100 },
    "TAQUILLA",
  );

  const opcionesSorteos = useMemo(
    () =>
      (sorteosData?.sorteos ?? []).map((s) => ({
        value: String(s.id),
        label: `${s.nombreSorteo} (${s.horaSorteo})`,
      })),
    [sorteosData],
  );

  const opcionesVendedores = useMemo(
    () =>
      (vendedoresData?.vendedores ?? []).map((v) => ({
        value: String(v.id),
        label: `${v.nombre} (${v.tipoCedula}-${v.cedula})`,
      })),
    [vendedoresData],
  );

  const handleFilterChange = useCallback(
    (nuevosFiltros: FiltrosLateralesReporte) => {
      setFiltros(nuevosFiltros);
      setPage(1);
    },
    [],
  );

  // 3. Datos derivados para la moneda seleccionada
  const resumenMonedas = data?.resumenMonedas ?? [];
  const listasPaginaActual = data?.listas ?? [];
  const totalItemsGeneral = data?.total ?? 0;
  const totalPages =
    data?.totalPages ?? (Math.ceil(totalItemsGeneral / limit) || 1);

  const listasFiltradasPorMoneda = listasPaginaActual.filter(
    (item) => item.moneda === monedaActiva,
  );

  const resumenActual = resumenMonedas.find((r) => r.moneda === monedaActiva);
  const configMonedaActual =
    MONEDAS_CONFIG.find((m) => m.value === monedaActiva) ?? MONEDAS_CONFIG[0];

  return (
    <div className="p-2 sm:p-6 max-w-7xl w-full mx-auto space-y-4 sm:space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Reporte de Listas
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Consulta las listas generadas por tu taquilla seleccionando la moneda.
        </p>
      </div>

      {/* Contenedor Principal (mismo grid responsive que VendedoresPage) */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Panel Izquierdo: Acordeón de Filtros */}
        <FormFiltrosTaquilla
          filtrosAbiertos={filtrosAbiertos}
          setFiltrosAbiertos={setFiltrosAbiertos}
          onFilterChange={handleFilterChange}
          opcionesSorteos={opcionesSorteos}
          opcionesVendedores={opcionesVendedores}
        />

        {/* Panel Derecho: Selector Radio de 5 Monedas + Tabla Única */}
        <div className="col-span-1 md:col-span-3 lg:col-span-4 space-y-4">
          {/* Selector Radio Superior (5 Monedas) */}
          <div
            role="radiogroup"
            aria-label="Seleccionar moneda del reporte"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5"
          >
            {MONEDAS_CONFIG.map((opcion) => {
              const isSelected = monedaActiva === opcion.value;
              const resumen = resumenMonedas.find(
                (r) => r.moneda === opcion.value,
              );
              const totalMonto = Number(resumen?.totalMonto ?? 0);

              return (
                <label
                  key={opcion.value}
                  className={`flex flex-col justify-between p-3 rounded-xl border transition-all cursor-pointer select-none ${
                    isSelected
                      ? "bg-white border-emerald-500 ring-2 ring-emerald-500/20 shadow-2xs"
                      : "bg-white/75 border-slate-200/80 hover:border-emerald-300 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold ${
                        isSelected ? "text-emerald-800" : "text-slate-600"
                      }`}
                    >
                      {opcion.label}
                    </span>
                    <input
                      type="radio"
                      name="monedaReporte"
                      value={opcion.value}
                      checked={isSelected}
                      onChange={() => setMonedaActiva(opcion.value)}
                      className="h-3.5 w-3.5 text-emerald-600 border-slate-300 focus:ring-emerald-500 accent-emerald-600 cursor-pointer"
                    />
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-1">
                    <span
                      className={`text-sm font-extrabold truncate ${
                        isSelected ? "text-slate-900" : "text-slate-700"
                      }`}
                    >
                      {totalMonto.toFixed(2)} {opcion.simbolo}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 shrink-0">
                      ({resumen?.cantidadListas ?? 0})
                    </span>
                  </div>
                </label>
              );
            })}
          </div>

          {/* Tabla Única de la Moneda Activa */}
          <BloqueMonedaReporte
            monedaActiva={monedaActiva}
            etiquetaMoneda={configMonedaActual.label}
            listas={listasFiltradasPorMoneda}
            resumenMoneda={resumenActual}
            currentPage={page}
            totalPages={totalPages}
            totalItemsGeneral={totalItemsGeneral}
            itemsPerPage={limit}
            isPending={isPending}
            isFetching={isFetching}
            isError={isError}
            error={error}
            onPageChange={(newPage) => {
              setPage(newPage);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </div>
      </div>
    </div>
  );
};
