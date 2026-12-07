// interfaces/ResponseReporteAdmin.interface.ts
import type { Monedas } from "../../../interfaces/generales.interface";
import type { ResumenMoneda } from "../../../TAQUILLAS_MODULO/reportes/interfaces/ResponseListasTaquillaReporte.interface";

export interface FiltrosReporteAdmin {
  taquillaId: string; // Filtro adicional exclusivo de Admin
  sorteoId: string;
  vendedorId: string;
  estatus: string;
  fromFecha: string;
  toFecha: string;
  fromMonto: string;
  toMonto: string;
  titulo: string;
  letra: string;
}

export interface ResumenTaquillaItem {
  taquillaId: number;
  nombreTaquilla: string;
  usuarioTaquilla?: string;
  cantidadListas: number;
  totalMonto: number;
  moneda: Monedas;
}

export interface ResponseReporteAdminInterface {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  resumenMonedas: ResumenMoneda[]; // Totales globales fijos por cada una de las 5 monedas
  taquillas: ResumenTaquillaItem[]; // Listado agrupado por taquilla
}
