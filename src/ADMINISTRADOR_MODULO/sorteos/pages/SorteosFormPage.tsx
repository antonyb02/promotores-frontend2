// pages/SorteosFormPage.tsx
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Save } from "lucide-react";
import { useNavigate, useParams } from "react-router";

import {
  getSorteoSchema,
  type SorteoSchemaType,
} from "../zod/sorteo.schema.zod";
import { useSorteoById } from "../hooks/useGetSorteoPorId";
import { useCrearSorteo } from "../hooks/useCrearSorteoAction";
import { useModificarSorteo } from "../hooks/useModificarSorteoAction";
import { SorteoDatosGeneralesCard } from "../components/SorteoDatosGenerales";
import { SorteoDiasCard } from "../components/SorteosDiasCard";
const DEFAULT_VALUES: SorteoSchemaType = {
  nombreSorteo: "",
  horaSorteo: "",
  diasDisponibles: [],
};

export const SorteosFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Validación estricta del parámetro URL
  const isNew = id === "new";
  const isValidId = Boolean(id && /^\d+$/.test(id));
  const isInvalidParam = !isNew && !isValidId;

  const {
    data: sorteoData,
    isPending: isLoadingSorteo,
    isError,
    error,
  } = useSorteoById(id);

  // Memoizamos el esquema de Zod según el modo
  const schema = useMemo(() => getSorteoSchema(), []);

  // Dentro de SorteosFormPage:
  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm<SorteoSchemaType>({
    resolver: zodResolver(schema),
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (isValidId && sorteoData) {
      reset({
        nombreSorteo: sorteoData.nombreSorteo,
        horaSorteo: sorteoData.horaSorteo,
        diasDisponibles: sorteoData.diasDisponibles ?? [],
      });
    } else if (isNew) {
      reset(DEFAULT_VALUES);
    }
  }, [isValidId, isNew, sorteoData, reset]);
  const { mutate: crearSorteo, isPending: isCreating } = useCrearSorteo();
  const { mutate: modificarSorteo, isPending: isModifying } =
    useModificarSorteo();

  // 1. Bloqueo inmediato si alguien escribió una URL inválida (ej. /Sorteos/hola)
  if (isInvalidParam) {
    return (
      <div className="p-6 max-w-5xl mx-auto text-center space-y-3">
        <p className="text-red-600 text-sm font-medium">
          El identificador de sorteo en la URL no es válido.
        </p>
        <button
          type="button"
          onClick={() => navigate("/sorteos")}
          className="px-4 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Volver a sorteos
        </button>
      </div>
    );
  }

  // 2. Estado de carga (solo en edición)
  if (isValidId && isLoadingSorteo) {
    return (
      <div className="p-6 max-w-5xl mx-auto text-center text-slate-500 text-sm">
        Cargando información del sorteo...
      </div>
    );
  }

  // 3. Error del servidor (ej. Sorteo no encontrado 404)
  if (isValidId && isError) {
    return (
      <div className="p-6 max-w-5xl mx-auto text-center space-y-3">
        <p className="text-red-600 text-sm font-medium">
          {error?.message || "No se pudo cargar el sorteo."}
        </p>
        <button
          type="button"
          onClick={() => navigate("/sorteos")}
          className="px-4 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Volver a sorteos
        </button>
      </div>
    );
  }

  const onSubmit = (values: SorteoSchemaType) => {
    const payload = { ...values };

    if (isValidId) {
      modificarSorteo(
        { form: payload, id: Number(id) },
        {
          onSuccess: () => {
            navigate("/sorteos");
          },
        },
      );
    } else {
      crearSorteo(payload, {
        onSuccess: () => {
          navigate("/sorteos");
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
          onClick={() => navigate("/sorteos")}
          className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition cursor-pointer"
          title="Volver a sorteos"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {isValidId ? "Editar Sorteo" : "Crear Nuevo Sorteo"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {isValidId
              ? `Modificando los datos de ${sorteoData?.nombreSorteo ?? ""} ${sorteoData?.horaSorteo ? `- ${sorteoData.horaSorteo}` : ""}`
              : "Completa los datos."}
          </p>
        </div>
      </div>

      {/* Formulario Modular */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <SorteoDatosGeneralesCard register={register} errors={errors} />
        <SorteoDiasCard
          register={register}
          errors={errors}
          control={control}
          setValue={setValue}
        />

        {/* Botones de acción */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/sorteos")}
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
                : "Crear sorteo"}
          </button>
        </div>
      </form>
    </div>
  );
};
