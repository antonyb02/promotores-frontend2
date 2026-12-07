import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { InputShared } from "../../../share/components/InputShared";
import type { VendedorSchemaType } from "../zod/vendedor.schema.zod";
import { SelectShared } from "../../../share/components/SelectShared";
import { TIPO_CEDULA } from "../data/vendedores.data";

interface Props {
  register: UseFormRegister<VendedorSchemaType>;
  errors: FieldErrors<VendedorSchemaType>;
}

export const VendedorDatosGeneralesCard = ({ register, errors }: Props) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200/70 shadow-2xs">
      <h2 className="text-sm sm:text-base font-bold text-slate-800 pb-3 mb-4 border-b border-slate-100">
        Información General
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <div>
          <SelectShared
            options={TIPO_CEDULA}
            label="Tipo de Cédula"
            placeholder="Seleccione un tipo"
            {...register("tipoCedula")}
          />
          {errors.tipoCedula && (
            <p className="text-red-500 text-xs -mt-2 mb-3">
              {errors.tipoCedula.message}
            </p>
          )}
        </div>

        <div>
          <InputShared
            label="Cédula"
            inputMode="numeric"
            placeholder="12345678"
            {...register("cedula")}
          />
          {errors.cedula && (
            <p className="text-red-500 text-xs -mt-2 mb-3">
              {errors.cedula.message}
            </p>
          )}
        </div>

        <div>
          <InputShared
            label="Nombre del Vendedor"
            placeholder="Ej. Juan Pérez"
            {...register("nombre")}
          />
          {errors.nombre && (
            <p className="text-red-500 text-xs -mt-2 mb-3">
              {errors.nombre.message}
            </p>
          )}
        </div>
        <div>
          <InputShared
            label="Telefono"
            inputMode="numeric"
            placeholder="04141234567"
            {...register("telefono")}
          />
          {errors.telefono && (
            <p className="text-red-500 text-xs -mt-2 mb-3">
              {errors.telefono.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
