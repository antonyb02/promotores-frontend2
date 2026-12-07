// pages/VendedoresFormPage.tsx
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Save } from "lucide-react";
import { useNavigate, useParams } from "react-router";

import {
  getVendedorSchema,
  type VendedorSchemaType,
} from "../zod/vendedor.schema.zod";
import { useVendedorById } from "../hooks/useGetVendedorPorId";
import { useCrearVendedor } from "../hooks/useCrearVendedorAction";
import { useModificarVendedor } from "../hooks/useModificarVendedorAction";
import { VendedorDatosGeneralesCard } from "../components/VendedorDatosGenerales";
import type { tipoFuente } from "../interfaces/tipoFuente.interface";

const DEFAULT_VALUES: VendedorSchemaType = {
  nombre: "",
  cedula: "",
  tipoCedula: "V",
  telefono: "",
};
interface Props {
  tipo: tipoFuente;
}

export const VendedoresFormPage = ({ tipo }: Props) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const basePath = tipo === "ADMIN" ? "/vendedores" : "/ventas/vendedores";

  // Validación estricta del parámetro URL
  const isNew = id === "new";
  const isValidId = Boolean(id && /^\d+$/.test(id));
  const isInvalidParam = !isNew && !isValidId;

  const {
    data: vendedorData,
    isPending: isLoadingVendedor,
    isError,
    error,
  } = useVendedorById(tipo, id);

  // Memoizamos el esquema de Zod según el modo
  const schema = useMemo(() => getVendedorSchema(), []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VendedorSchemaType>({
    resolver: zodResolver(schema),
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (isValidId && vendedorData) {
      reset({
        nombre: vendedorData.nombre,
        cedula: vendedorData.cedula,
        tipoCedula: vendedorData.tipoCedula,
        telefono: vendedorData.telefono,
      });
    } else if (isNew) {
      reset(DEFAULT_VALUES);
    }
  }, [isValidId, isNew, vendedorData, reset]);
  const { mutate: crearVendedor, isPending: isCreating } = useCrearVendedor();
  const { mutate: modificarVendedor, isPending: isModifying } =
    useModificarVendedor();

  // 1. Bloqueo inmediato si alguien escribió una URL inválida (ej. /Vendedores/hola)
  if (isInvalidParam) {
    return (
      <div className="p-6 max-w-5xl mx-auto text-center space-y-3">
        <p className="text-red-600 text-sm font-medium">
          El identificador de vendedor en la URL no es válido.
        </p>
        <button
          type="button"
          onClick={() => navigate(basePath)}
          className="px-4 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Volver a vendedores
        </button>
      </div>
    );
  }

  // 2. Estado de carga (solo en edición)
  if (isValidId && isLoadingVendedor) {
    return (
      <div className="p-6 max-w-5xl mx-auto text-center text-slate-500 text-sm">
        Cargando información del vendedor...
      </div>
    );
  }

  // 3. Error del servidor (ej. Vendedor no encontrado 404)
  if (isValidId && isError) {
    return (
      <div className="p-6 max-w-5xl mx-auto text-center space-y-3">
        <p className="text-red-600 text-sm font-medium">
          {error?.message || "No se pudo cargar el vendedor."}
        </p>
        <button
          type="button"
          onClick={() => navigate(basePath)}
          className="px-4 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Volver a vendedores
        </button>
      </div>
    );
  }

  const onSubmit = (values: VendedorSchemaType) => {
    const payload = { ...values };

    if (isValidId) {
      modificarVendedor(
        { form: payload, id: Number(id), tipo },
        {
          onSuccess: () => {
            navigate(basePath);
          },
        },
      );
    } else {
      crearVendedor(
        { form: payload, tipo },
        {
          onSuccess: () => {
            navigate(basePath);
          },
        },
      );
    }
  };

  return (
    <div className="p-2 sm:p-6 max-w-5xl w-full mx-auto space-y-6">
      {/* Cabecera */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate(basePath)}
          className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition cursor-pointer"
          title="Volver a vendedores"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {isValidId ? "Editar Vendedor" : "Crear Nuevo Vendedor"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {isValidId
              ? `Modificando los datos de ${vendedorData?.nombre ?? ""}`
              : "Completa los datos."}
          </p>
        </div>
      </div>

      {/* Formulario Modular */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <VendedorDatosGeneralesCard register={register} errors={errors} />

        {/* Botones de acción */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate(basePath)}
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
                : "Crear vendedor"}
          </button>
        </div>
      </form>
    </div>
  );
};
