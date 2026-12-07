// componentes/ModalAnularLista.tsx
import { useState } from "react";
import { AlertTriangle, Ban, Loader2, X } from "lucide-react";
import { useAnularLista } from "../hooks/useAnularLista";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ModalAnularLista = ({ isOpen, onClose }: Props) => {
  const [listaIdInput, setListaIdInput] = useState("");
  const [errorLocal, setErrorLocal] = useState<string | null>(null);

  const { mutate: anularLista, isPending } = useAnularLista();

  if (!isOpen) return null;

  const handleCerrar = () => {
    if (isPending) return;
    setListaIdInput("");
    setErrorLocal(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorLocal(null);

    const idNumerico = Number(listaIdInput.trim());
    if (!listaIdInput.trim() || Number.isNaN(idNumerico) || idNumerico <= 0) {
      setErrorLocal("Ingresa un número de ID válido (ej. 124).");
      return;
    }

    anularLista(idNumerico, {
      onSuccess: () => {
        setListaIdInput("");
        setErrorLocal(null);
        onClose();
      },
      onError: (err) => {
        // Muestra también el error dentro del modal por si el taquillero necesita leerlo con calma
        setErrorLocal(err.message);
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fadeIn">
      <div
        className="bg-white w-full max-w-md rounded-xl border border-slate-200 shadow-xl overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-anular-titulo"
      >
        {/* Cabecera */}
        <div className="px-5 py-4 bg-rose-50/70 border-b border-rose-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-rose-100 text-rose-600">
              <Ban className="w-4 h-4" />
            </div>
            <div>
              <h3
                id="modal-anular-titulo"
                className="text-sm sm:text-base font-bold text-slate-900"
              >
                Anular Lista
              </h3>
              <p className="text-xs text-slate-500">
                Solo se pueden anular listas antes de la hora del sorteo.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCerrar}
            disabled={isPending}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg transition cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cuerpo del Formulario */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-amber-50 border border-amber-200/80 text-amber-800 text-xs">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
            <p>
              Esta acción anulará permanentemente el ticket impreso. Verifica el{" "}
              <span className="font-bold">ID</span> en la esquina superior
              derecha del comprobante.
            </p>
          </div>

          <div>
            <label
              htmlFor="input-id-anular"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              ID de la Lista
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm font-bold text-slate-400 pointer-events-none">
                #
              </span>
              <input
                id="input-id-anular"
                type="text"
                inputMode="numeric"
                autoFocus
                value={listaIdInput}
                onChange={(e) => {
                  setErrorLocal(null);
                  setListaIdInput(e.target.value.replace(/\D/g, ""));
                }}
                placeholder="Ej. 124"
                className="w-full pl-8 pr-3.5 py-2.5 text-sm font-mono font-bold text-slate-800 bg-white border border-slate-200 rounded-lg outline-none focus:border-rose-500 focus:ring-3 focus:ring-rose-500/15 transition"
              />
            </div>

            {errorLocal && (
              <p className="mt-1.5 text-xs font-medium text-red-600 bg-red-50 px-2.5 py-1.5 rounded-md">
                {errorLocal}
              </p>
            )}
          </div>

          {/* Botones */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={handleCerrar}
              disabled={isPending}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isPending || !listaIdInput.trim()}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-50 disabled:pointer-events-none rounded-lg shadow-2xs transition cursor-pointer"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Anulando...
                </>
              ) : (
                <>
                  <Ban className="w-4 h-4" />
                  Confirmar Anulación
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
