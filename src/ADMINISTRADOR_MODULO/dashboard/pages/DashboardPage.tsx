import { Plus } from "lucide-react";
import { stats } from "../data/dataDashboard";

export default function DashboardPage() {
  return (
    <div className="p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
      {/* Encabezado de Sección */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Panel de Administración
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Administra tus listas, vendedores y taquillas en tiempo real.
          </p>
        </div>
        <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#B8C6F8] hover:bg-[#a3b5f5] text-slate-900 font-semibold text-sm px-4 py-2.5 rounded-lg shadow-2xs transition-all cursor-pointer">
          <Plus className="w-4 h-4" />
          Nuevo Registro
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200/70 shadow-2xs hover:border-[#B8C6F8] transition-colors"
          >
            <p className="text-xs font-medium text-slate-500">{stat.title}</p>
            <div className="flex items-baseline justify-between mt-2">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                {stat.value}
              </h3>
            </div>
            <p className="text-[11px] text-slate-400 mt-2">{stat.subtitle}</p>
          </div>
        ))}
      </div>

      {/* Tabla con Scroll Horizontal fluido en móvil */}
      <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-800">
              Resumen de Plataformas y productos
            </h2>
            <p className="text-xs text-slate-400">
              Resumen operativo de tus puntos conectados
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-[#F8F9FD] text-slate-500 text-xs font-semibold border-b border-slate-100">
                <th className="py-3 px-4 sm:px-6">Plataforma</th>
                <th className="py-3 px-4 sm:px-6">Moneda</th>
                <th className="py-3 px-4 sm:px-6 text-right">
                  Ventas pendientes
                </th>
                <th className="py-3 px-4 sm:px-6 text-right">
                  Premios pendientes
                </th>
                <th className="py-3 px-4 sm:px-6">Fecha cargada hasta</th>
                <th className="py-3 px-4 sm:px-6 text-right">
                  Dias de retraso de carga
                </th>
                <th className="py-3 px-4 sm:px-6">Facturada hasta</th>
                <th className="py-3 px-4 sm:px-6">
                  Pendiente por factura desde
                </th>
                <th className="py-3 px-4 sm:px-6">
                  Pendiente por factura hasta
                </th>
                <th className="py-3 px-4 sm:px-6 text-right">
                  Cantidad de reportes pendientes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm"></tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
