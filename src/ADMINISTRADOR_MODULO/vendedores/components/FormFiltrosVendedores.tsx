import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { InputShared } from "../../../share/components/InputShared";
import { SelectShared } from "../../../share/components/SelectShared";
import { ESTATUS_USUARIO, TIPO_CEDULA } from "../data/vendedores.data";
import { useForm, useWatch } from "react-hook-form";
import { useEffect, useRef } from "react";
import type { FilterVendedoresFormInterface } from "../interfaces/FilterVendedoresForm.interface";

interface Props {
  filtrosAbiertos: boolean;
  setFiltrosAbiertos: React.Dispatch<React.SetStateAction<boolean>>;
  onFilterChange: (filtros: FilterVendedoresFormInterface) => void;
}

const DEFAULT_VALUES: FilterVendedoresFormInterface = {
  nombre: "",
  estatus: "",
  cedula: "",
  tipoCedula: "",
  telefono: "",
};
export const FormFiltrosVendedores = ({
  filtrosAbiertos,
  setFiltrosAbiertos,
  onFilterChange,
}: Props) => {
  const {
    register,
    formState: { errors },
    control,
    reset,
  } = useForm<FilterVendedoresFormInterface>({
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
              Filtra los vendedores por características.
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
            <SelectShared
              options={TIPO_CEDULA}
              label="Tipo de Cedula"
              placeholder="Todos"
              {...register("tipoCedula")}
            />
            {errors.tipoCedula && (
              <p className="text-red-500 text-sm -mt-2 mb-3">
                {errors.tipoCedula.message}
              </p>
            )}
            <InputShared
              label="Cedula"
              type="number"
              placeholder="123456789"
              {...register("cedula")}
            />
            {errors.cedula && (
              <p className="text-red-500 text-sm -mt-2 mb-3">
                {errors.cedula.message}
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
              label="Telefono"
              type="number"
              placeholder="04141234567"
              {...register("telefono")}
            />
            {errors.telefono && (
              <p className="text-red-500 text-sm -mt-2 mb-3">
                {errors.telefono.message}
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
