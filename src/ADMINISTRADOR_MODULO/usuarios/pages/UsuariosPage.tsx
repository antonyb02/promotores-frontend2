import { useCallback, useState } from "react";
import { Plus } from "lucide-react";
import { FormFiltrosUsuarios } from "../components/FormFiltrosUsuarios";
import { useFilterUsuarios } from "../hooks/useFilterUsuarios";
import { TablePagination } from "../../../share/components/TablePagination";
import { TableUsuarios } from "../components/TableUsuarios";
import type { FilterUsuariosFormInterface } from "../interfaces/FilterUsuariosForm.interface";
import type {
  EstatusUsuario,
  RolesUsuario,
} from "../../../interfaces/generales.interface";
import { useActivarDesactivarSuspenderUsuarios } from "../hooks/useActivarDesactivarSuspenderUsuarioAction";
import { useEliminarUsuarios } from "../hooks/useEliminarUsuarioAction";
import { toast } from "sonner";
import { useNavigate } from "react-router";

export const UsuariosPage = () => {
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 10;

  const [filtros, setFiltros] = useState<FilterUsuariosFormInterface>({
    apellido: "",
    nombre: "",
    correo: "",
    estatus: "",
    permisos: "",
    rol: "",
    usuario: "",
  });
  const { mutate: cambiarEstatusUsuario, isPending: isCambiandoEstatus } =
    useActivarDesactivarSuspenderUsuarios();
  const { mutate: eliminarUsuario, isPending: isEliminandoUsuario } =
    useEliminarUsuarios();
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleFilterChange = useCallback(
    (nuevosFiltros: FilterUsuariosFormInterface) => {
      setFiltros(nuevosFiltros);
      setPage(1);
    },
    [],
  );

  const { data, isPending, isFetching, error, isError } = useFilterUsuarios({
    page,
    limit,
    nombre: filtros.nombre,
    apellido: filtros.apellido,
    usuario: filtros.usuario,
    correo: filtros.correo,
    permisos: filtros.permisos,
    estatus: (filtros.estatus as EstatusUsuario) || undefined,
    rol: (filtros.rol as RolesUsuario) || undefined,
  });
  const usuarios = data?.usuarios ?? [];
  const totalItems = data?.total ?? 0;
  const totalPages = data?.totalPages ?? (Math.ceil(totalItems / limit) || 1);
  const navigate = useNavigate();

  return (
    <div className="p-2 sm:p-6 max-w-7xl w-full mx-auto space-y-4 sm:space-y-6">
      {/* Encabezado de Sección */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Panel de Usuarios
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Administra tus usuarios administrativos en tiempo real.
          </p>
        </div>
        <button
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#B8C6F8] hover:bg-[#a3b5f5] text-slate-900 font-semibold text-sm px-4 py-2.5 rounded-lg shadow-2xs transition-all cursor-pointer"
          onClick={() => navigate("/usuarios/new")}
        >
          <Plus className="w-4 h-4" />
          Nuevo Usuario
        </button>
      </div>

      {/* Contenedor Principal */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Panel de Filtros (Acordeón en móvil, fijo en escritorio) */}
        <FormFiltrosUsuarios
          filtrosAbiertos={filtrosAbiertos}
          setFiltrosAbiertos={setFiltrosAbiertos}
          onFilterChange={handleFilterChange}
        />
        {/* Tabla con Scroll Horizontal fluido en móvil */}
        <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs overflow-hidden col-span-1 md:col-span-3 lg:col-span-4">
          <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-800">
                Resumen de usuarios
              </h2>
              <p className="text-xs text-slate-400">
                Gestiona los usuarios según los filtros.
              </p>
            </div>
          </div>
          <TableUsuarios
            isFetching={isFetching || isCambiandoEstatus || isEliminandoUsuario}
            isPending={isPending}
            usuarios={usuarios}
            error={error}
            isError={isError}
            onToggleStatus={(usuario) =>
              cambiarEstatusUsuario({
                id: usuario.id,
                to: usuario.estatus === "ACTIVO" ? "desactivar" : "activar",
              })
            }
            onSuspend={(usuario) =>
              cambiarEstatusUsuario({
                id: usuario.id,
                to: "suspender",
              })
            }
            onDelete={(usuario) => {
              toast(`¿Eliminar a ${usuario.nombre}?`, {
                description: "Esta acción no se puede deshacer.",
                action: {
                  label: "Eliminar",
                  onClick: () => eliminarUsuario(usuario.id),
                },
                cancel: {
                  label: "Cancelar",
                  onClick: () => {},
                },
              });
            }}
            onEdit={(usuario) => navigate(`/usuarios/${usuario.id}`)}
          />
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
