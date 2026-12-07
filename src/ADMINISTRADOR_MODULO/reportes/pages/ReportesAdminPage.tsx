// pages/ReportesAdminPage.tsx
import { useCallback, useMemo, useState } from "react";
import { FormFiltrosReporteAdmin } from "../components/FormFiltrosReporteAdmin";
import { TableTotalesPorTaquilla } from "../components/TableTotalesPorTaquilla";
import { ModalDetalleListasTaquilla } from "../components/ModalDetalleListasTaquilla";
import { useFilterTaquillas } from "../../taquillas/hooks/useFilterTaquillas";
import { useFilterSorteos } from "../../sorteos/hooks/useFilterSorteos";
import { useFilterVendedores } from "../../vendedores/hooks/useFilterVendedores";
import type {
  FiltrosReporteAdmin,
  ResumenTaquillaItem,
} from "../interface/ResponseReporteAdmin.interface";
import type { Monedas } from "../../../interfaces/generales.interface";
import { useGetListasAdminFilter } from "../hook/useGetListasAdminFilter";
import { useGetDetalleListasTaquillaAdmin } from "../hook/useGetDetalleLista";
import { MONEDAS_CONFIG } from "../../../data/monedas.data";

export const ReportesAdminPage = () => {
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);
  const [monedaActiva, setMonedaActiva] = useState<Monedas>("BS");
  const [page, setPage] = useState(1);
  const limit = 10;

  // Estado del modal al hacer clic en una taquilla
  const [taquillaModal, setTaquillaModal] =
    useState<ResumenTaquillaItem | null>(null);
  const [pageModal, setPageModal] = useState(1);

  const [filtros, setFiltros] = useState<FiltrosReporteAdmin>({
    taquillaId: "",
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

  // 1. Consulta principal: devuelve ResponseReporteListaAdminInterface[]
  const {
    data: reporteTaquillas = [],
    isPending,
    isFetching,
    isError,
    error,
  } = useGetListasAdminFilter(filtros);

  // 2. Consulta del Modal (solo cuando el admin hace clic en una taquilla)
  const { data: detalleModalData, isFetching: isLoadingModal } =
    useGetDetalleListasTaquillaAdmin(
      {
        ...filtros,
        taquillaId: taquillaModal ? String(taquillaModal.taquillaId) : "",
        moneda: monedaActiva,
        page: pageModal,
        limit: 10,
      },
      Boolean(taquillaModal),
    );

  // 3. Catálogos reales para los selectores de filtros
  const { data: taquillasCat } = useFilterTaquillas({ page: 1, limit: 100 });
  const { data: sorteosCat } = useFilterSorteos({ page: 1, limit: 100 });
  const { data: vendedoresCat } = useFilterVendedores(
    { page: 1, limit: 100 },
    "ADMIN",
  );

  const opcionesTaquillas = useMemo(
    () =>
      (taquillasCat?.taquillas ?? []).map((t) => ({
        value: String(t.id),
        label: t.nombreTaquilla ?? t.usuario,
      })),
    [taquillasCat],
  );

  const opcionesSorteos = useMemo(
    () =>
      (sorteosCat?.sorteos ?? []).map((s) => ({
        value: String(s.id),
        label: `${s.nombreSorteo} (${s.horaSorteo})`,
      })),
    [sorteosCat],
  );

  const opcionesVendedores = useMemo(
    () =>
      (vendedoresCat?.vendedores ?? []).map((v) => ({
        value: String(v.id),
        label: `${v.nombre} (${v.tipoCedula}-${v.cedula})`,
      })),
    [vendedoresCat],
  );

  const handleFilterChange = useCallback(
    (nuevosFiltros: FiltrosReporteAdmin) => {
      setFiltros(nuevosFiltros);
      setPage(1);
    },
    [],
  );

  const handleAbrirDetalleTaquilla = (taquilla: ResumenTaquillaItem) => {
    setPageModal(1);
    setTaquillaModal(taquilla);
  };

  // 4. Totales globales por cada una de las 5 monedas (para los radios superiores)
  const totalesGlobalesPorMoneda = useMemo(() => {
    const mapa = new Map<
      Monedas,
      { totalMonto: number; cantidadListas: number }
    >();

    reporteTaquillas.forEach((taq) => {
      taq.totalesPorMoneda.forEach((tm) => {
        const mon = tm.moneda as Monedas;
        const actual = mapa.get(mon) ?? { totalMonto: 0, cantidadListas: 0 };
        mapa.set(mon, {
          totalMonto: actual.totalMonto + Number(tm.totalMonto || 0),
          cantidadListas:
            actual.cantidadListas + Number(tm.cantidadListas || 0),
        });
      });
    });

    return mapa;
  }, [reporteTaquillas]);

  // 5. Filas de taquillas para la moneda activa
  const filasTaquillasMonedaActiva: ResumenTaquillaItem[] = useMemo(() => {
    return reporteTaquillas
      .map((taq) => {
        const datoMoneda = taq.totalesPorMoneda.find(
          (tm) => tm.moneda === monedaActiva,
        );
        return {
          taquillaId: taq.taquillaId,
          nombreTaquilla: taq.nombreTaquilla,
          cantidadListas: datoMoneda?.cantidadListas ?? 0,
          totalMonto: Number(datoMoneda?.totalMonto ?? 0),
          moneda: monedaActiva,
        };
      })
      .filter((item) => item.cantidadListas > 0 || item.totalMonto > 0);
  }, [reporteTaquillas, monedaActiva]);

  // Paginación local del detalle de taquillas (sin alterar el total global de abajo)
  const totalTaquillas = filasTaquillasMonedaActiva.length;
  const totalPages = Math.ceil(totalTaquillas / limit) || 1;
  const taquillasPaginadas = filasTaquillasMonedaActiva.slice(
    (page - 1) * limit,
    page * limit,
  );

  const resumenActual = totalesGlobalesPorMoneda.get(monedaActiva) ?? {
    totalMonto: 0,
    cantidadListas: 0,
  };
  const configMonedaActual =
    MONEDAS_CONFIG.find((m) => m.value === monedaActiva) ?? MONEDAS_CONFIG[0];

  return (
    <div className="p-2 sm:p-6 max-w-7xl w-full mx-auto space-y-4 sm:space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Reporte General por Taquillas
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Supervisa los totales vendidos por cada taquilla y haz clic sobre ella
          para auditar sus listas.
        </p>
      </div>

      {/* Contenedor Principal */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Panel Izquierdo: Acordeón de Filtros */}
        <FormFiltrosReporteAdmin
          filtrosAbiertos={filtrosAbiertos}
          setFiltrosAbiertos={setFiltrosAbiertos}
          onFilterChange={handleFilterChange}
          opcionesTaquillas={opcionesTaquillas}
          opcionesSorteos={opcionesSorteos}
          opcionesVendedores={opcionesVendedores}
        />

        {/* Panel Derecho: Selector Radio de 5 Monedas + Tabla de Taquillas */}
        <div className="col-span-1 md:col-span-3 lg:col-span-4 space-y-4">
          {/* Selector Radio Superior (5 Monedas) */}
          <div
            role="radiogroup"
            aria-label="Seleccionar moneda del reporte"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5"
          >
            {MONEDAS_CONFIG.map((opcion) => {
              const isSelected = monedaActiva === opcion.value;
              const resumen = totalesGlobalesPorMoneda.get(opcion.value);
              const totalMonto = resumen?.totalMonto ?? 0;

              return (
                <label
                  key={opcion.value}
                  className={`flex flex-col justify-between p-3 rounded-xl border transition-all cursor-pointer select-none ${
                    isSelected
                      ? "bg-white border-indigo-500 ring-2 ring-[#B8C6F8] shadow-2xs"
                      : "bg-white/75 border-slate-200/80 hover:border-[#B8C6F8] hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold ${
                        isSelected ? "text-indigo-800" : "text-slate-600"
                      }`}
                    >
                      {opcion.label}
                    </span>
                    <input
                      type="radio"
                      name="monedaReporteAdmin"
                      value={opcion.value}
                      checked={isSelected}
                      onChange={() => {
                        setMonedaActiva(opcion.value);
                        setPage(1);
                      }}
                      className="h-3.5 w-3.5 text-indigo-600 border-slate-300 focus:ring-indigo-500 accent-indigo-600 cursor-pointer"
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

          {/* Tabla Única de Totales por Taquilla */}
          <TableTotalesPorTaquilla
            monedaActiva={monedaActiva}
            etiquetaMoneda={configMonedaActual.label}
            taquillas={taquillasPaginadas}
            resumenMoneda={{
              moneda: monedaActiva,
              totalMonto: resumenActual.totalMonto,
              cantidadListas: resumenActual.cantidadListas,
            }}
            currentPage={page}
            totalPages={totalPages}
            totalItemsGeneral={totalTaquillas}
            itemsPerPage={limit}
            isPending={isPending}
            isFetching={isFetching}
            isError={isError}
            error={error}
            onSelectTaquilla={handleAbrirDetalleTaquilla}
            onPageChange={(newPage) => {
              setPage(newPage);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </div>
      </div>

      {/* Modal con el Desglose de Listas de la Taquilla Seleccionada */}
      <ModalDetalleListasTaquilla
        taquilla={taquillaModal}
        monedaActiva={monedaActiva}
        filtrosAplicados={filtros}
        onClose={() => setTaquillaModal(null)}
        listasDetalle={(detalleModalData?.listas ?? []).filter(
          (l) => l.moneda === monedaActiva,
        )}
        totalRegistros={
          detalleModalData?.resumenMonedas?.find(
            (r) => r.moneda === monedaActiva,
          )?.cantidadListas ??
          taquillaModal?.cantidadListas ??
          0
        }
        totalPages={detalleModalData?.totalPages ?? 1}
        page={pageModal}
        isLoading={isLoadingModal}
        onPageChange={setPageModal}
      />
    </div>
  );
};
