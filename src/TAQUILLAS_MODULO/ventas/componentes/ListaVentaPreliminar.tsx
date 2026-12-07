import { FileImage } from "lucide-react";
import type { SorteoItem } from "./ListaSorteos";
import type { VendedorSeleccionadoInfo } from "./ListaFormularioInputs";

interface Props {
  sorteo: SorteoItem | null;
  titulo?: string;
  vendedor: VendedorSeleccionadoInfo | null;
  numero?: string;
  letra?: string;
  monto?: number;
  moneda?: string;
  imagenPreview: string | null;
}

export const ListaVistaPreliminar = ({
  sorteo,
  titulo,
  vendedor,
  numero,
  letra = "A",
  monto,
  moneda = "BS",
  imagenPreview,
}: Props) => {
  return (
    <div className="rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/30 p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
          Vista Preliminar de la Lista
        </span>
        {sorteo && (
          <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
            {sorteo.nombreSorteo} • {sorteo.horaSorteo}
          </span>
        )}
      </div>

      <div className="bg-white rounded-lg border border-slate-200/80 p-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <div className="md:col-span-2 space-y-2.5 text-sm">
          <div className="flex justify-between border-b border-slate-100 pb-1.5">
            <span className="text-slate-400 text-xs">Título:</span>
            <span className="font-semibold text-slate-800">
              {titulo || "Sin título"}
            </span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-1.5">
            <span className="text-slate-400 text-xs">Vendedor:</span>
            <span className="font-semibold text-slate-800">
              {vendedor
                ? `${vendedor.nombre} (${vendedor.cedulaCompleta})`
                : "No seleccionado"}
            </span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-1.5">
            <span className="text-slate-400 text-xs">Número Jugado:</span>
            <span className="font-mono font-bold text-lg text-emerald-700">
              {numero
                ? `${numero.padStart(3, "0")} - ${letra}`
                : `--- - ${letra}`}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400 text-xs">Monto Total:</span>
            <span className="font-bold text-base text-slate-900">
              {monto && !Number.isNaN(monto)
                ? `${monto} ${moneda}`
                : `0.00 ${moneda}`}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center border border-slate-100 rounded-lg bg-slate-50 h-36 overflow-hidden p-2">
          {imagenPreview ? (
            <img
              src={imagenPreview}
              alt="Vista previa"
              className="max-h-full max-w-full object-contain rounded"
            />
          ) : (
            <div className="text-center text-slate-400">
              <FileImage className="w-7 h-7 mx-auto mb-1 opacity-40" />
              <p className="text-[11px]">Sin imagen adjunta</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
