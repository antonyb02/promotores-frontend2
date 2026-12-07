// components/SorteoDiasCard.tsx
import type {
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
  Control,
} from "react-hook-form";
import { useWatch } from "react-hook-form";
import { CalendarDays } from "lucide-react";
import {
  DIAS_SEMANA_VALUES,
  type DiaSemana,
  type SorteoSchemaType,
} from "../zod/sorteo.schema.zod";

const OPCIONES_DIAS: { value: DiaSemana; label: string; corto: string }[] = [
  { value: "LUNES", label: "Lunes", corto: "Lun" },
  { value: "MARTES", label: "Martes", corto: "Mar" },
  { value: "MIERCOLES", label: "Miércoles", corto: "Mié" },
  { value: "JUEVES", label: "Jueves", corto: "Jue" },
  { value: "VIERNES", label: "Viernes", corto: "Vie" },
  { value: "SABADO", label: "Sábado", corto: "Sáb" },
  { value: "DOMINGO", label: "Domingo", corto: "Dom" },
];

interface Props {
  register: UseFormRegister<SorteoSchemaType>;
  errors: FieldErrors<SorteoSchemaType>;
  control: Control<SorteoSchemaType>;
  setValue: UseFormSetValue<SorteoSchemaType>;
}

export const SorteoDiasCard = ({
  register,
  errors,
  control,
  setValue,
}: Props) => {
  const diasSeleccionados =
    useWatch({ control, name: "diasDisponibles" }) ?? [];
  const todosSeleccionados =
    diasSeleccionados.length === DIAS_SEMANA_VALUES.length;

  const handleToggleTodos = () => {
    setValue(
      "diasDisponibles",
      todosSeleccionados ? [] : [...DIAS_SEMANA_VALUES],
      {
        shouldValidate: true,
      },
    );
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200/70 shadow-2xs">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-4 h-4 text-indigo-600" />
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-800">
              Días de Sorteo
            </h2>
            <p className="text-xs text-slate-400">
              Selecciona los días de la semana en que juega este sorteo.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleTodos}
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50/70 hover:bg-indigo-100/70 px-3 py-1.5 rounded-lg transition cursor-pointer"
        >
          {todosSeleccionados ? "Desmarcar todos" : "Seleccionar todos"}
        </button>
      </div>

      {/* Grid de 7 Checkboxes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {OPCIONES_DIAS.map((dia) => {
          const isChecked = diasSeleccionados.includes(dia.value);

          return (
            <label
              key={dia.value}
              className={`flex items-center gap-2.5 p-3 rounded-lg border transition-all cursor-pointer select-none ${
                isChecked
                  ? "border-indigo-500 bg-[#B8C6F8]/25 text-slate-900 shadow-2xs"
                  : "border-slate-200/80 hover:border-[#B8C6F8] hover:bg-slate-50 text-slate-600"
              }`}
            >
              <input
                type="checkbox"
                value={dia.value}
                {...register("diasDisponibles")}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 accent-indigo-600 cursor-pointer"
              />
              <span className="text-xs sm:text-sm font-semibold">
                {dia.label}
              </span>
            </label>
          );
        })}
      </div>

      {errors.diasDisponibles && (
        <p className="text-red-500 text-xs mt-2.5 font-medium">
          {errors.diasDisponibles.message}
        </p>
      )}
    </div>
  );
};
