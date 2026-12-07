import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { InputShared } from "../../../share/components/InputShared";
import { SelectShared } from "../../../share/components/SelectShared";
import { ROLES_USUARIO } from "../data/usuarios.data";
import type { UsuarioSchemaType } from "../zod/usuario.schema.zod";

interface Props {
  register: UseFormRegister<UsuarioSchemaType>;
  errors: FieldErrors<UsuarioSchemaType>;
  isEditing: boolean;
}

export const UsuarioDatosGeneralesCard = ({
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
            label="Usuario"
            placeholder="Ej. juan.perez"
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
            label="Correo electrónico"
            type="email"
            placeholder="correo@ejemplo.com"
            {...register("correo")}
          />
          {errors.correo && (
            <p className="text-red-500 text-xs -mt-2 mb-3">
              {errors.correo.message}
            </p>
          )}
        </div>

        <div>
          <InputShared
            label="Nombre"
            placeholder="Nombre"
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
            label="Apellido"
            placeholder="Apellido"
            {...register("apellido")}
          />
          {errors.apellido && (
            <p className="text-red-500 text-xs -mt-2 mb-3">
              {errors.apellido.message}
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

        <div>
          <SelectShared
            label="Rol"
            placeholder="Seleccionar"
            options={ROLES_USUARIO}
            {...register("rol")}
          />
          {errors.rol && (
            <p className="text-red-500 text-xs -mt-2 mb-3">
              {errors.rol.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
