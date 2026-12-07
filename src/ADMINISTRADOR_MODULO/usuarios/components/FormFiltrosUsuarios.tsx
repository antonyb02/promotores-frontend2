import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { InputShared } from "../../../share/components/InputShared";
import { SelectShared } from "../../../share/components/SelectShared";
import { ESTATUS_USUARIO, ROLES_USUARIO } from "../data/usuarios.data";
import type { FilterUsuariosFormInterface } from "../interfaces/FilterUsuariosForm.interface";
import { useForm, useWatch } from "react-hook-form";
import { useEffect, useRef } from "react";

interface Props {
  filtrosAbiertos: boolean;
  setFiltrosAbiertos: React.Dispatch<React.SetStateAction<boolean>>;
  onFilterChange: (filtros: FilterUsuariosFormInterface) => void;
}

const DEFAULT_VALUES: FilterUsuariosFormInterface = {
  apellido: "",
  nombre: "",
  correo: "",
  estatus: "",
  permisos: "",
  rol: "",
  usuario: "",
};
export const FormFiltrosUsuarios = ({
  filtrosAbiertos,
  setFiltrosAbiertos,
  onFilterChange,
}: Props) => {
  const {
    register,
    formState: { errors },
    control,
    reset,
  } = useForm<FilterUsuariosFormInterface>({
    defaultValues: DEFAULT_VALUES,
  });
  const valoresActuales = useWatch({ control });

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timer = setTimeout(() => {
      onFilterChange({
        ...DEFAULT_VALUES,
        ...valoresActuales,
      });
    }, 450);

    return () => clearTimeout(timer);
  }, [valoresActuales, onFilterChange]);

  const handleLimpiar = () => {
    reset(DEFAULT_VALUES);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs hover:border-[#B8C6F8] transition-colors col-span-1 md:col-span-2 lg:col-span-1 h-fit overflow-hidden">
      {/* Botón/Cabecera del Acordeón */}
      <button
        type="button"
        onClick={() => setFiltrosAbiertos(!filtrosAbiertos)}
        aria-expanded={filtrosAbiertos}
        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between text-left md:cursor-default"
      >
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#F8F9FD] text-slate-600 md:hidden">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-800">
              Filtros de búsqueda
            </h2>
            <p className="text-xs text-slate-400">
              Filtra los usuarios por características.
            </p>
          </div>
        </div>

        {/* Flecha indicadora (solo visible en móvil) */}
        <ChevronDown
          className={`w-5 h-5 text-slate-400 transition-transform duration-200 md:hidden ${
            filtrosAbiertos ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Cuerpo del Acordeón */}
      <div
        className={`${
          filtrosAbiertos ? "block" : "hidden"
        } md:block px-4 sm:px-5 pb-4 pt-3 border-t border-slate-100`}
      >
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-x-2.5">
            <InputShared
              label="Usuario"
              type="text"
              placeholder="User01"
              {...register("usuario")}
            />
            {errors.usuario && (
              <p className="text-red-500 text-sm -mt-2 mb-3">
                {errors.usuario.message}
              </p>
            )}
            <InputShared
              label="Nombre"
              type="text"
              placeholder="Nombre"
              {...register("nombre")}
            />
            {errors.nombre && (
              <p className="text-red-500 text-sm -mt-2 mb-3">
                {errors.nombre.message}
              </p>
            )}
            <InputShared
              label="Apellido"
              type="text"
              placeholder="Apellido"
              {...register("apellido")}
            />
            {errors.apellido && (
              <p className="text-red-500 text-sm -mt-2 mb-3">
                {errors.apellido.message}
              </p>
            )}
            <InputShared
              label="Correo"
              type="text"
              placeholder="ejemplo@gmail.com"
              {...register("correo")}
            />
            {errors.correo && (
              <p className="text-red-500 text-sm -mt-2 mb-3">
                {errors.correo.message}
              </p>
            )}
            <SelectShared
              options={ESTATUS_USUARIO}
              label="Estatus"
              placeholder="Todos"
              {...register("estatus")}
            />
            {errors.estatus && (
              <p className="text-red-500 text-sm -mt-2 mb-3">
                {errors.estatus.message}
              </p>
            )}
            <SelectShared
              label="Rol"
              options={ROLES_USUARIO}
              placeholder="Todos"
              {...register("rol")}
            />
            {errors.rol && (
              <p className="text-red-500 text-sm -mt-2 mb-3">
                {errors.rol.message}
              </p>
            )}
            <div className="col-span-2 md:col-span-1">
              <InputShared
                label="Permisos"
                type="text"
                placeholder="usuarios:leer"
                {...register("permisos")}
              />
              {errors.permisos && (
                <p className="text-red-500 text-sm -mt-2 mb-3">
                  {errors.permisos.message}
                </p>
              )}
            </div>
          </div>
        </form>

        {/* Botón opcional para limpiar filtros en móvil */}
        <div className="mt-2 pt-2 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
            onClick={handleLimpiar}
          >
            Limpiar filtros
          </button>
        </div>
      </div>
    </div>
  );
};
