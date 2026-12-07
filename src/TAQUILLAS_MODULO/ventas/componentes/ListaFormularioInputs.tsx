// componentes/ListaFormularioInputs.tsx
import { useEffect, useState } from "react";
import {
  type FieldErrors,
  type UseFormRegister,
  type UseFormSetValue,
  type UseFormWatch,
} from "react-hook-form";
import {
  CheckCircle2,
  FileImage,
  Loader2,
  UserCheck,
  XCircle,
} from "lucide-react";
import type { ListaSchemaType } from "../zod/lista.schema.zod";
import type { TipoCedula } from "../../../interfaces/vendedores.interface";
import { useGetVendedorPorCedula } from "../hooks/useGetVendedorCedula";

const MONEDAS = [
  { value: "BS", label: "Bolívares (Bs.)" },
  { value: "USD", label: "Dólares ($)" },
  { value: "COP", label: "Pesos Colombianos ($$)" },
  { value: "EUR", label: "Euro (€)" },
  { value: "BRL", label: "Real Brasileño (R$)" },
];

const LETRAS_NUMERO = ["A", "B", "C"] as const;
const TIPOS_CEDULA: TipoCedula[] = ["V", "E"];

export interface VendedorSeleccionadoInfo {
  id: number;
  nombre: string;
  cedulaCompleta: string;
  telefono?: string;
}

interface Props {
  register: UseFormRegister<ListaSchemaType>;
  errors: FieldErrors<ListaSchemaType>;
  setValue: UseFormSetValue<ListaSchemaType>;
  imagenNombre?: string;
  fileInputKey: number;
  onImagenSelect: (file: File) => void;
  onVendedorChange: (vendedor: VendedorSeleccionadoInfo | null) => void;
  watch: UseFormWatch<{
    titulo: string;
    moneda: "BS" | "USD" | "COP" | "BRL" | "EUR";
    numero: string;
    letra: "A" | "B" | "C";
    monto: number;
    sorteoId: number;
    vendedorId: number;
    imagen: File;
  }>;
}

export const ListaFormularioInputs = ({
  register,
  errors,
  setValue,
  imagenNombre,
  fileInputKey,
  onImagenSelect,
  onVendedorChange,
  watch,
}: Props) => {
  const [tipoCedula, setTipoCedula] = useState<TipoCedula>("V");
  const [cedulaInput, setCedulaInput] = useState("");
  const [cedulaDebounced, setCedulaDebounced] = useState("");

  // Debounce de 500ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setCedulaDebounced(cedulaInput.trim());
    }, 500);
    return () => clearTimeout(timer);
  }, [cedulaInput]);

  const {
    data: vendedorData,
    isFetching: buscandoVendedor,
    isError: isErrorVendedor,
    error: errorVendedorObj,
  } = useGetVendedorPorCedula(cedulaDebounced, tipoCedula);

  const vendedorValido =
    cedulaDebounced.length >= 6 &&
    vendedorData &&
    vendedorData.estatus === "ACTIVO"
      ? vendedorData
      : null;

  const mensajeErrorVendedor =
    cedulaDebounced.length >= 6 && !buscandoVendedor
      ? isErrorVendedor
        ? errorVendedorObj?.message || "Vendedor no encontrado"
        : vendedorData && vendedorData.estatus !== "ACTIVO"
          ? `El vendedor está ${vendedorData.estatus.toLowerCase()}`
          : null
      : null;

  // Sincroniza vendedorId en RHF y notifica al padre para el preliminar/PDF
  useEffect(() => {
    if (vendedorValido) {
      setValue("vendedorId", vendedorValido.id, { shouldValidate: true });
      onVendedorChange({
        id: vendedorValido.id,
        nombre: vendedorValido.nombre,
        cedulaCompleta: `${tipoCedula}-${cedulaDebounced}`,
        telefono: vendedorValido.telefono,
      });
    } else {
      setValue("vendedorId", 0, { shouldValidate: false });
      onVendedorChange(null);
    }
  }, [vendedorValido, tipoCedula, cedulaDebounced, setValue, onVendedorChange]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setValue("imagen", file, { shouldValidate: true });
    onImagenSelect(file);
  };

  const montoTotalLista = watch("monto") * 12;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Título */}
      <div className="sm:col-span-2 lg:col-span-1">
        <label className="block text-xs font-semibold text-slate-600 mb-1.5">
          Título de la lista
        </label>
        <input
          type="text"
          {...register("titulo")}
          placeholder="Ej. RIFA DE MACK"
          className="w-full px-3.5 py-2.5 text-sm text-slate-800 bg-white border border-slate-200 rounded-md outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/15 transition"
        />
        {errors.titulo && (
          <p className="text-red-500 text-xs mt-1">{errors.titulo.message}</p>
        )}
      </div>

      {/* Moneda */}
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1.5">
          Moneda
        </label>
        <select
          {...register("moneda")}
          className="w-full px-3.5 py-2.5 text-sm text-slate-800 bg-white border border-slate-200 rounded-md outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/15 transition"
        >
          {MONEDAS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
        {errors.moneda && (
          <p className="text-red-500 text-xs mt-1">{errors.moneda.message}</p>
        )}
      </div>

      {/* Número (3 cifras) + Letra (A, B, C) */}
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1.5">
          Número y Letra
        </label>
        <div className="flex rounded-md shadow-2xs">
          <input
            type="text"
            inputMode="numeric"
            maxLength={3}
            {...register("numero", {
              onChange: (e) => {
                e.target.value = e.target.value.replace(/\D/g, "");
              },
            })}
            placeholder="000 - 999"
            className="w-full px-3.5 py-2.5 text-sm font-mono font-bold tracking-widest text-slate-800 bg-white border border-slate-200 rounded-l-md outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/15 focus:z-10 transition"
          />
          <select
            {...register("letra")}
            aria-label="Letra"
            className="px-3.5 py-2.5 text-sm font-bold text-emerald-800 bg-emerald-50/70 border border-l-0 border-slate-200 rounded-r-md outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/15 focus:z-10 transition cursor-pointer"
          >
            {LETRAS_NUMERO.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
        {errors.numero && (
          <p className="text-red-500 text-xs mt-1">{errors.numero.message}</p>
        )}
      </div>

      {/* Monto positivo */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Monto Ticket
          </label>
          <input
            type="number"
            min="0.01"
            step="any"
            {...register("monto", { valueAsNumber: true })}
            placeholder="0.00"
            className="w-full px-3.5 py-2.5 text-sm text-slate-800 bg-white border border-slate-200 rounded-md outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/15 transition"
          />
          {errors.monto && (
            <p className="text-red-500 text-xs mt-1">{errors.monto.message}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Total Lista
          </label>
          <input
            readOnly
            type="number"
            min="0.01"
            step="any"
            value={montoTotalLista}
            placeholder="0.00"
            className="w-full px-3.5 py-2.5 text-sm text-slate-800 bg-white border border-slate-200 rounded-md outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/15 transition"
          />
          {errors.monto && (
            <p className="text-red-500 text-xs mt-1">{errors.monto.message}</p>
          )}
        </div>
      </div>

      {/* Cédula del Vendedor */}
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1.5">
          Cédula del Vendedor
        </label>
        <div className="flex rounded-md shadow-2xs">
          <select
            value={tipoCedula}
            onChange={(e) => setTipoCedula(e.target.value as TipoCedula)}
            aria-label="Tipo de cédula"
            className="px-3 py-2.5 text-sm font-bold text-slate-700 bg-slate-50 border border-r-0 border-slate-200 rounded-l-md outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/15 focus:z-10 transition cursor-pointer"
          >
            {TIPOS_CEDULA.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <div className="relative flex-1">
            <input
              type="text"
              inputMode="numeric"
              value={cedulaInput}
              onChange={(e) =>
                setCedulaInput(e.target.value.replace(/\D/g, ""))
              }
              placeholder="12345678"
              className="w-full px-3.5 py-2.5 pr-9 text-sm text-slate-800 bg-white border border-slate-200 rounded-r-md outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/15 transition"
            />
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
              {buscandoVendedor ? (
                <Loader2 className="w-4 h-4 text-emerald-600 animate-spin" />
              ) : vendedorValido ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : mensajeErrorVendedor ? (
                <XCircle className="w-4 h-4 text-red-500" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-slate-200" />
              )}
            </div>
          </div>
        </div>

        {vendedorValido && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
            <UserCheck className="w-3.5 h-3.5 shrink-0" />
            {vendedorValido.nombre}
          </p>
        )}
        {mensajeErrorVendedor && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 bg-red-50 px-2.5 py-1 rounded-md">
            <XCircle className="w-3.5 h-3.5 shrink-0" />
            {mensajeErrorVendedor}
          </p>
        )}
        {!vendedorValido && !mensajeErrorVendedor && errors.vendedorId && (
          <p className="text-red-500 text-xs mt-1">
            {errors.vendedorId.message}
          </p>
        )}
      </div>
      {/* Captura de Imagen PNG / JPG */}
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1.5">
          Imagen (PNG o JPG)
        </label>
        <label className="flex items-center gap-2 w-full px-3.5 py-2 text-sm text-slate-600 bg-slate-50 hover:bg-emerald-50/50 border border-dashed border-slate-300 hover:border-emerald-400 rounded-md cursor-pointer transition">
          <FileImage className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="truncate text-xs font-medium">
            {imagenNombre || "Seleccionar imagen..."}
          </span>
          <input
            key={fileInputKey}
            type="file"
            accept="image/png, image/jpeg"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
        {errors.imagen && (
          <p className="text-red-500 text-xs mt-1">{errors.imagen.message}</p>
        )}
      </div>
    </div>
  );
};
