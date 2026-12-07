// components/FormFiltrosReporteAdmin.tsx
import { useEffect, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { InputShared } from "../../../share/components/InputShared";
import { SelectShared } from "../../../share/components/SelectShared";
import type { FiltrosReporteAdmin } from "../interface/ResponseReporteAdmin.interface";

export interface OpcionSelect {
  value: string;
  label: string;
}

interface Props {
  filtrosAbiertos: boolean;
  setFiltrosAbiertos: React.Dispatch<React.SetStateAction<boolean>>;
  onFilterChange: (filtros: FiltrosReporteAdmin) => void;
  opcionesTaquillas: OpcionSelect[];
  opcionesSorteos: OpcionSelect[];
  opcionesVendedores: OpcionSelect[];
}

const DEFAULT_VALUES: FiltrosReporteAdmin = {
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
};

const OPCIONES_ESTATUS: OpcionSelect[] = [
  { value: "ACTIVO", label: "Activa" },
  { value: "ANULADA", label: "Anulada" },
];

const OPCIONES_LETRA: OpcionSelect[] = [
  { value: "A", label: "Letra A" },
  { value: "B", label: "Letra B" },
  { value: "C", label: "Letra C" },
];

export const FormFiltrosReporteAdmin = ({
  filtrosAbiertos,
  setFiltrosAbiertos,
  onFilterChange,
  opcionesTaquillas,
  opcionesSorteos,
  opcionesVendedores,
}: Props) => {
  const { register, control, reset } = useForm<FiltrosReporteAdmin>({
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
      {/* Cabecera del Acordeón */}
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
              Filtros globales
            </h2>
            <p className="text-xs text-slate-400">
              Filtra por taquilla, sorteo, vendedor o fecha.
            </p>
          </div>
        </div>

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
            {/* Taquilla (Filtro exclusivo Admin) */}
            <div className="col-span-2 md:col-span-1">
              <SelectShared
                options={opcionesTaquillas}
                label="Taquilla"
                placeholder="Todas las taquillas"
                {...register("taquillaId")}
              />
            </div>

            {/* Título */}
            <div className="col-span-2 md:col-span-1">
              <InputShared
                label="Título"
                type="text"
                placeholder="Ej. RIFA DE MACK"
                {...register("titulo")}
              />
            </div>

            {/* Sorteo */}
            <SelectShared
              options={opcionesSorteos}
              label="Sorteo"
              placeholder="Todos"
              {...register("sorteoId")}
            />

            {/* Vendedor */}
            <SelectShared
              options={opcionesVendedores}
              label="Vendedor"
              placeholder="Todos"
              {...register("vendedorId")}
            />

            {/* Letra */}
            <SelectShared
              options={OPCIONES_LETRA}
              label="Letra"
              placeholder="Todas"
              {...register("letra")}
            />

            {/* Estatus */}
            <SelectShared
              options={OPCIONES_ESTATUS}
              label="Estatus"
              placeholder="Todos"
              {...register("estatus")}
            />

            {/* Rango de Fechas */}
            <InputShared
              label="Desde Fecha"
              type="date"
              {...register("fromFecha")}
            />
            <InputShared
              label="Hasta Fecha"
              type="date"
              {...register("toFecha")}
            />

            {/* Rango de Montos */}
            <InputShared
              label="Monto Mín."
              type="number"
              min="0"
              step="any"
              placeholder="0.00"
              {...register("fromMonto")}
            />
            <InputShared
              label="Monto Máx."
              type="number"
              min="0"
              step="any"
              placeholder="0.00"
              {...register("toMonto")}
            />
          </div>
        </form>

        <div className="mt-2 pt-2 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={handleLimpiar}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
          >
            Limpiar filtros
          </button>
        </div>
      </div>
    </div>
  );
};
