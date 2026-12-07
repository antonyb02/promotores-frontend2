// componentes/FormFiltrosTaquilla.tsx
import { useEffect, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { InputShared } from "../../../share/components/InputShared";
import { SelectShared } from "../../../share/components/SelectShared";

export interface OpcionSelect {
  value: string;
  label: string;
}

export interface FiltrosLateralesReporte {
  sorteoId: string;
  vendedorId: string;
  estatus: string;
  fromFecha: string;
  toFecha: string;
  fromMonto: string;
  toMonto: string;
  titulo: string;
  letra: string;
}

interface Props {
  filtrosAbiertos: boolean;
  setFiltrosAbiertos: React.Dispatch<React.SetStateAction<boolean>>;
  onFilterChange: (filtros: FiltrosLateralesReporte) => void;
  opcionesSorteos: OpcionSelect[];
  opcionesVendedores: OpcionSelect[];
}

const DEFAULT_VALUES: FiltrosLateralesReporte = {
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

export const FormFiltrosTaquilla = ({
  filtrosAbiertos,
  setFiltrosAbiertos,
  onFilterChange,
  opcionesSorteos,
  opcionesVendedores,
}: Props) => {
  const { register, control, reset } = useForm<FiltrosLateralesReporte>({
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
    <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs hover:border-emerald-300 transition-colors col-span-1 md:col-span-2 lg:col-span-1 h-fit overflow-hidden">
      {/* Botón/Cabecera del Acordeón */}
      <button
        type="button"
        onClick={() => setFiltrosAbiertos(!filtrosAbiertos)}
        aria-expanded={filtrosAbiertos}
        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between text-left md:cursor-default"
      >
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 md:hidden">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-800">
              Filtros de reporte
            </h2>
            <p className="text-xs text-slate-400">
              Filtra tus listas por fecha, sorteo o monto.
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
            {/* Título (ocupa 2 columnas en móvil para evitar huecos) */}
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

        {/* Botón para limpiar filtros */}
        <div className="mt-2 pt-2 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={handleLimpiar}
            className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 cursor-pointer"
          >
            Limpiar filtros
          </button>
        </div>
      </div>
    </div>
  );
};
