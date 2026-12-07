import { useCallback, useState } from "react";
import { Plus } from "lucide-react";
import { TablePagination } from "../../../share/components/TablePagination";
import type { EstatusUsuario } from "../../../interfaces/generales.interface";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { useActivarDesactivarSuspenderSorteos } from "../hooks/useActivarDesactivarSuspenderSorteoAction";
import { useEliminarSorteos } from "../hooks/useEliminarSorteoAction";
import { useFilterSorteos } from "../hooks/useFilterSorteos";
import type { FilterSorteosFormInterface } from "../interfaces/FilterSorteosForm.interface";
import { FormFiltrosSorteos } from "../components/FormFiltrosSorteos";
import { TableSorteos } from "../components/TableSorteos";

export const SorteosPage = () => {
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 10;

  const [filtros, setFiltros] = useState<FilterSorteosFormInterface>({
    nombreSorteo: "",
    estatus: "",
    horaSorteo: "",
  });
  const { mutate: cambiarEstatusSorteo, isPending: isCambiandoEstatus } =
    useActivarDesactivarSuspenderSorteos();
  const { mutate: eliminarSorteo, isPending: isEliminandoSorteo } =
    useEliminarSorteos();
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleFilterChange = useCallback(
    (nuevosFiltros: FilterSorteosFormInterface) => {
      setFiltros(nuevosFiltros);
      setPage(1);
    },
    [],
  );

  const { data, isPending, isFetching, error, isError } = useFilterSorteos({
    page,
    limit,
    nombreSorteo: filtros.nombreSorteo,
    horaSorteo: filtros.horaSorteo,
    estatus: (filtros.estatus as EstatusUsuario) || undefined,
  });
  const sorteos = data?.sorteos ?? [];
  const totalItems = data?.total ?? 0;
  const totalPages = data?.totalPages ?? (Math.ceil(totalItems / limit) || 1);
  const navigate = useNavigate();

  return (
    <div className="p-2 sm:p-6 max-w-7xl w-full mx-auto space-y-4 sm:space-y-6">
      {/* Encabezado de Sección */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Panel de Sorteos
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Administra tus sorteos en tiempo real.
          </p>
        </div>
        <button
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#B8C6F8] hover:bg-[#a3b5f5] text-slate-900 font-semibold text-sm px-4 py-2.5 rounded-lg shadow-2xs transition-all cursor-pointer"
          onClick={() => navigate("/sorteos/new")}
        >
          <Plus className="w-4 h-4" />
          Nuevo Sorteo
        </button>
      </div>

      {/* Contenedor Principal */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Panel de Filtros (Acordeón en móvil, fijo en escritorio) */}
        <FormFiltrosSorteos
          filtrosAbiertos={filtrosAbiertos}
          setFiltrosAbiertos={setFiltrosAbiertos}
          onFilterChange={handleFilterChange}
        />
        {/* Tabla con Scroll Horizontal fluido en móvil */}
        <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs overflow-hidden col-span-1 md:col-span-3 lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-800">
                  Resumen de sorteos
                </h2>
                <p className="text-xs text-slate-400">
                  Gestiona los sorteos según los filtros.
                </p>
              </div>
            </div>
            <TableSorteos
              isFetching={
                isFetching || isCambiandoEstatus || isEliminandoSorteo
              }
              isPending={isPending}
              sorteos={sorteos}
              error={error}
              isError={isError}
              onToggleStatus={(sorteo) =>
                cambiarEstatusSorteo({
                  id: sorteo.id,
                  to: sorteo.estatus === "ACTIVO" ? "desactivar" : "activar",
                })
              }
              onSuspend={(sorteo) =>
                cambiarEstatusSorteo({
                  id: sorteo.id,
                  to: "suspender",
                })
              }
              onDelete={(sorteo) => {
                toast(
                  `¿Eliminar a ${sorteo.nombreSorteo + " " + sorteo.horaSorteo}?`,
                  {
                    description: "Esta acción no se puede deshacer.",
                    action: {
                      label: "Eliminar",
                      onClick: () => eliminarSorteo(sorteo.id),
                    },
                    cancel: {
                      label: "Cancelar",
                      onClick: () => {},
                    },
                  },
                );
              }}
              onEdit={(sorteo) => navigate(`/sorteos/${sorteo.id}`)}
            />
          </div>
          <TablePagination
            currentPage={page}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={limit}
            onPageChange={(newPage) => handlePageChange(newPage)}
          />
        </div>
      </div>
    </div>
  );
};
