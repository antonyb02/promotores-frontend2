import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { InputShared } from "../../../share/components/InputShared";
import type { TaquillaSchemaType } from "../zod/taquilla.schema.zod";

interface Props {
  register: UseFormRegister<TaquillaSchemaType>;
  errors: FieldErrors<TaquillaSchemaType>;
  isEditing: boolean;
}

export const TaquillaDatosGeneralesCard = ({
  register,
  errors,
  isEditing,
}: Props) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200/70 shadow-2xs">
      <h2 className="text-sm sm:text-base font-bold text-slate-800 pb-3 mb-4 border-b border-slate-100">
        Información General
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <div>
          <InputShared
            label="Taquilla"
            placeholder="Ej. Conga 1"
            {...register("nombreTaquilla")}
          />
          {errors.nombreTaquilla && (
            <p className="text-red-500 text-xs -mt-2 mb-3">
              {errors.nombreTaquilla.message}
            </p>
          )}
        </div>

        <div>
          <InputShared
            label="Usuario"
            placeholder="Taquilla123"
            {...register("usuario")}
          />
          {errors.usuario && (
            <p className="text-red-500 text-xs -mt-2 mb-3">
              {errors.usuario.message}
            </p>
          )}
        </div>

        <div>
          <InputShared
            label={isEditing ? "Nueva Contraseña (opcional)" : "Contraseña"}
            type="password"
            placeholder="••••••••"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-red-500 text-xs -mt-2 mb-3">
              {errors.password.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
