// pages/UsuariosFormPage.tsx
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Save } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { PERMISOS_DISPONIBLES } from "../data/usuarios.data";
import { useUsuarioById } from "../hooks/useGetUsuarioPorId";

import { UsuarioPermisosCard } from "../components/UsuarioPermisosCard";
import {
  getUsuarioSchema,
  type UsuarioSchemaType,
} from "../zod/usuario.schema.zod";
import { UsuarioDatosGeneralesCard } from "../components/UsuarioDatosGenerales";
import { useCrearUsuarios } from "../hooks/useCrearUsuarioAction";
import { useModificarUsuario } from "../hooks/useModificarUsuarioAction";

const DEFAULT_VALUES: UsuarioSchemaType = {
  apellido: "",
  nombre: "",
  correo: "",
  permisos: [],
  rol: "OPERADOR",
  usuario: "",
  password: "",
};

export const UsuariosFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Validación estricta del parámetro URL
  const isNew = id === "new";
  const isValidId = Boolean(id && /^\d+$/.test(id));
  const isInvalidParam = !isNew && !isValidId;

  const {
    data: usuarioData,
    isPending: isLoadingUsuario,
    isError,
    error,
  } = useUsuarioById(id);

  // Memoizamos el esquema de Zod según el modo
  const schema = useMemo(() => getUsuarioSchema(isValidId), [isValidId]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<UsuarioSchemaType>({
    resolver: zodResolver(schema),
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (isValidId && usuarioData) {
      reset({
        usuario: usuarioData.usuario,
        nombre: usuarioData.nombre,
        apellido: usuarioData.apellido,
        correo: usuarioData.correo,
        password: "",
        rol: usuarioData.rol,
        permisos: usuarioData.permisos ?? [],
      });
    } else if (isNew) {
      reset(DEFAULT_VALUES);
    }
  }, [isValidId, isNew, usuarioData, reset]);
  const { mutate: crearUsuario, isPending: isCreating } = useCrearUsuarios();
  const { mutate: modificarUsuario, isPending: isModifying } =
    useModificarUsuario();

  // 1. Bloqueo inmediato si alguien escribió una URL inválida (ej. /usuarios/hola)
  if (isInvalidParam) {
    return (
      <div className="p-6 max-w-5xl mx-auto text-center space-y-3">
        <p className="text-red-600 text-sm font-medium">
          El identificador de usuario en la URL no es válido.
        </p>
        <button
          type="button"
          onClick={() => navigate("/usuarios")}
          className="px-4 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Volver a usuarios
        </button>
      </div>
    );
  }

  // 2. Estado de carga (solo en edición)
  if (isValidId && isLoadingUsuario) {
    return (
      <div className="p-6 max-w-5xl mx-auto text-center text-slate-500 text-sm">
        Cargando información del usuario...
      </div>
    );
  }

  // 3. Error del servidor (ej. usuario no encontrado 404)
  if (isValidId && isError) {
    return (
      <div className="p-6 max-w-5xl mx-auto text-center space-y-3">
        <p className="text-red-600 text-sm font-medium">
          {error?.message || "No se pudo cargar el usuario."}
        </p>
        <button
          type="button"
          onClick={() => navigate("/usuarios")}
          className="px-4 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Volver a usuarios
        </button>
      </div>
    );
  }

  const onSubmit = (values: UsuarioSchemaType) => {
    const payload = { ...values };
    if (isValidId && !payload.password) {
      delete payload.password;
    }

    if (isValidId) {
      modificarUsuario({ form: payload, id: Number(id) });
    } else {
      crearUsuario(payload, {
        onSuccess: () => {
          navigate("/usuarios");
        },
      });
    }
  };

  return (
    <div className="p-2 sm:p-6 max-w-5xl w-full mx-auto space-y-6">
      {/* Cabecera */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate("/usuarios")}
          className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition cursor-pointer"
          title="Volver a usuarios"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {isValidId ? "Editar Usuario" : "Crear Nuevo Usuario"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {isValidId
              ? `Modificando los datos y permisos de ${usuarioData?.usuario ?? ""}`
              : "Completa los datos y asigna los permisos de acceso."}
          </p>
        </div>
      </div>

      {/* Formulario Modular */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <UsuarioDatosGeneralesCard
          register={register}
          errors={errors}
          isEditing={isValidId}
        />

        <UsuarioPermisosCard
          register={register}
          onSelectAll={() =>
            setValue(
              "permisos",
              PERMISOS_DISPONIBLES.map((p) => p.id),
              { shouldDirty: true },
            )
          }
          onClearAll={() => setValue("permisos", [], { shouldDirty: true })}
        />

        {/* Botones de acción */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/usuarios")}
            className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition cursor-pointer"
          >
            Cancelar
          </button>
          <button
            disabled={isCreating || isModifying}
            type="submit"
            className="inline-flex items-center gap-2 bg-[#B8C6F8] hover:bg-[#a3b5f5] disabled:opacity-50 disabled:pointer-events-none text-slate-900 font-semibold text-sm px-5 py-2.5 rounded-lg shadow-2xs transition cursor-pointer"
          >
            <Save className="w-4 h-4" />
            {isCreating || isModifying
              ? "Guardando..."
              : isValidId
                ? "Guardar Cambios"
                : "Crear Usuario"}
          </button>
        </div>
      </form>
    </div>
  );
};
