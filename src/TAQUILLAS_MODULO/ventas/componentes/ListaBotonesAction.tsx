// componentes/ListaBotonesAccion.tsx
import { Ban, CheckCircle2, RotateCcw } from "lucide-react";

interface Props {
  isCreating: boolean;
  onOpenAnular: () => void;
  onReset: () => void;
}

export const ListaBotonesAccion = ({
  isCreating,
  onOpenAnular,
  onReset,
}: Props) => {
  return (
    <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
      <button
        type="button"
        onClick={onOpenAnular}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition cursor-pointer"
      >
        <Ban className="w-4 h-4" />
        Anular Lista
      </button>

      <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-2.5">
        <button
          type="button"
          onClick={onReset}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>

        <button
          type="submit"
          disabled={isCreating}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:pointer-events-none text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-2xs transition cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCreating ? "Generando..." : "Generar Lista"}
        </button>
      </div>
    </div>
  );
};
