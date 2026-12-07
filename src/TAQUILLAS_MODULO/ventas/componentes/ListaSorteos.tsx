import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Ticket,
} from "lucide-react";

export interface SorteoItem {
  id: number;
  nombreSorteo: string;
  horaSorteo: string;
}

interface Props {
  sorteosAbiertos: boolean;
  setSorteosAbiertos: React.Dispatch<React.SetStateAction<boolean>>;
  sorteos: SorteoItem[];
  sorteoSeleccionado: SorteoItem | null;
  onSelectSorteo: (sorteo: SorteoItem) => void;
  isLoading: boolean;
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
}

export const ListaSorteos = ({
  sorteosAbiertos,
  setSorteosAbiertos,
  sorteos,
  sorteoSeleccionado,
  onSelectSorteo,
  isLoading,
  page,
  totalPages,
  onPageChange,
}: Props) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs hover:border-emerald-300 transition-colors col-span-1 md:col-span-2 lg:col-span-1 h-fit overflow-hidden">
      {/* Cabecera del Acordeón */}
      <button
        type="button"
        onClick={() => setSorteosAbiertos(!sorteosAbiertos)}
        aria-expanded={sorteosAbiertos}
        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between text-left md:cursor-default"
      >
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 md:hidden">
            <Ticket className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-800">
              Sorteos Disponibles
            </h2>
            <p className="text-xs text-slate-400">
              {sorteoSeleccionado
                ? `Seleccionado: ${sorteoSeleccionado.nombreSorteo} (${sorteoSeleccionado.horaSorteo})`
                : "Selecciona el sorteo destino."}
            </p>
          </div>
        </div>

        <ChevronDown
          className={`w-5 h-5 text-slate-400 transition-transform duration-200 md:hidden ${
            sorteosAbiertos ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Cuerpo del Acordeón */}
      <div
        className={`${
          sorteosAbiertos ? "block" : "hidden"
        } md:block border-t border-slate-100`}
      >
        {/* Contenedor Scrolleable de Radios */}
        <div className="px-4 sm:px-5 py-3 max-h-95 overflow-y-auto space-y-2">
          {isLoading ? (
            <p className="py-6 text-center text-xs text-slate-400">
              Cargando sorteos...
            </p>
          ) : sorteos.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-400">
              No hay sorteos activos disponibles.
            </p>
          ) : (
            sorteos.map((sorteo) => {
              const isSelected = sorteoSeleccionado?.id === sorteo.id;

              return (
                <label
                  key={sorteo.id}
                  className={`flex items-center justify-between p-3 rounded-lg border transition-all cursor-pointer select-none ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/70 shadow-2xs"
                      : "border-slate-200/80 hover:border-emerald-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="sorteoSeleccionado"
                      value={sorteo.id}
                      checked={isSelected}
                      onChange={() => {
                        onSelectSorteo(sorteo);
                        setSorteosAbiertos(false);
                      }}
                      className="h-4 w-4 text-emerald-600 border-slate-300 focus:ring-emerald-500 cursor-pointer accent-emerald-600"
                    />
                    <div>
                      <p
                        className={`text-sm font-semibold leading-tight ${
                          isSelected ? "text-emerald-950" : "text-slate-700"
                        }`}
                      >
                        {sorteo.nombreSorteo}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                        <Clock className="w-3 h-3 text-emerald-600" />
                        {sorteo.horaSorteo}
                      </span>
                    </div>
                  </div>
                </label>
              );
            })
          )}
        </div>

        {/* Paginación Compacta (solo si hay más de 1 página) */}
        {totalPages > 1 && (
          <div className="px-4 py-2.5 bg-[#F8F9FD] border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onPageChange(page - 1)}
              disabled={page === 1}
              className="p-1 text-slate-600 bg-white border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              aria-label="Página anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-semibold text-slate-500">
              Pág. {page} de {totalPages}
            </span>

            <button
              type="button"
              onClick={() => onPageChange(page + 1)}
              disabled={page === totalPages}
              className="p-1 text-slate-600 bg-white border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              aria-label="Página siguiente"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
