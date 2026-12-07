// pages/TaquillasFormPage.tsx
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Save } from "lucide-react";
import { useNavigate, useParams } from "react-router";

import {
  getTaquillaSchema,
  type TaquillaSchemaType,
} from "../zod/taquilla.schema.zod";
import { useTaquillaById } from "../hooks/useGetTaquillaPorId";
import { useCrearTaquilla } from "../hooks/useCrearTaquillaAction";
import { useModificarTaquilla } from "../hooks/useModificarTaquillaAction";
import { TaquillaDatosGeneralesCard } from "../components/TaquillaDatosGenerales";

const DEFAULT_VALUES: TaquillaSchemaType = {
  nombreTaquilla: "",
  usuario: "",
  password: "",
};

export const TaquillasFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Validación estricta del parámetro URL
  const isNew = id === "new";
  const isValidId = Boolean(id && /^\d+$/.test(id));
  const isInvalidParam = !isNew && !isValidId;

  const {
    data: taquillaData,
    isPending: isLoadingTaquilla,
    isError,
    error,
  } = useTaquillaById(id);

  // Memoizamos el esquema de Zod según el modo
  const schema = useMemo(() => getTaquillaSchema(isValidId), [isValidId]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaquillaSchemaType>({
    resolver: zodResolver(schema),
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (isValidId && taquillaData) {
      reset({
        usuario: taquillaData.usuario,
        nombreTaquilla: taquillaData.nombreTaquilla,
        password: "",
      });
    } else if (isNew) {
      reset(DEFAULT_VALUES);
    }
  }, [isValidId, isNew, taquillaData, reset]);
  const { mutate: crearTaquilla, isPending: isCreating } = useCrearTaquilla();
  const { mutate: modificarTaquilla, isPending: isModifying } =
    useModificarTaquilla();

  // 1. Bloqueo inmediato si alguien escribió una URL inválida (ej. /Taquillas/hola)
  if (isInvalidParam) {
    return (
      <div className="p-6 max-w-5xl mx-auto text-center space-y-3">
        <p className="text-red-600 text-sm font-medium">
          El identificador de taquilla en la URL no es válido.
        </p>
        <button
          type="button"
          onClick={() => navigate("/taquillas")}
          className="px-4 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Volver a taquillas
        </button>
      </div>
    );
  }

  // 2. Estado de carga (solo en edición)
  if (isValidId && isLoadingTaquilla) {
    return (
      <div className="p-6 max-w-5xl mx-auto text-center text-slate-500 text-sm">
        Cargando información de la taquilla...
      </div>
    );
  }

  // 3. Error del servidor (ej. Taquilla no encontrado 404)
  if (isValidId && isError) {
    return (
      <div className="p-6 max-w-5xl mx-auto text-center space-y-3">
        <p className="text-red-600 text-sm font-medium">
          {error?.message || "No se pudo cargar la taquilla."}
        </p>
        <button
          type="button"
          onClick={() => navigate("/taquillas")}
          className="px-4 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Volver a taquillas
        </button>
      </div>
    );
  }

  const onSubmit = (values: TaquillaSchemaType) => {
    const payload = { ...values };
    if (isValidId && !payload.password) {
      delete payload.password;
    }

    if (isValidId) {
      modificarTaquilla(
        { form: payload, id: Number(id) },
        {
          onSuccess: () => {
            navigate("/taquillas");
          },
        },
      );
    } else {
      crearTaquilla(payload, {
        onSuccess: () => {
          navigate("/taquillas");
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
          onClick={() => navigate("/taquillas")}
          className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition cursor-pointer"
          title="Volver a taquillas"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {isValidId ? "Editar Taquilla" : "Crear Nueva Taquilla"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {isValidId
              ? `Modificando los datos de ${taquillaData?.nombreTaquilla ?? ""}`
              : "Completa los datos."}
          </p>
        </div>
      </div>

      {/* Formulario Modular */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <TaquillaDatosGeneralesCard
          register={register}
          errors={errors}
          isEditing={isValidId}
        />

        {/* Botones de acción */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/taquillas")}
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
                : "Crear taquilla"}
          </button>
        </div>
      </form>
    </div>
  );
};
