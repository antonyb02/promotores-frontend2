import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { InputShared } from "../../../share/components/InputShared";
import type { SorteoSchemaType } from "../zod/sorteo.schema.zod";

interface Props {
  register: UseFormRegister<SorteoSchemaType>;
  errors: FieldErrors<SorteoSchemaType>;
}

export const SorteoDatosGeneralesCard = ({ register, errors }: Props) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200/70 shadow-2xs">
      <h2 className="text-sm sm:text-base font-bold text-slate-800 pb-3 mb-4 border-b border-slate-100">
        Información General
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <div>
          <InputShared
            label="Nombre del sorteo"
            placeholder="Ej. Loto Gatto"
            {...register("nombreSorteo")}
          />
          {errors.nombreSorteo && (
            <p className="text-red-500 text-xs -mt-2 mb-3">
              {errors.nombreSorteo.message}
            </p>
          )}
        </div>
        <div>
          <InputShared
            label="Hora del sorteo"
            inputMode="text"
            placeholder="13:00"
            {...register("horaSorteo")}
          />
          {errors.horaSorteo && (
            <p className="text-red-500 text-xs -mt-2 mb-3">
              {errors.horaSorteo.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
