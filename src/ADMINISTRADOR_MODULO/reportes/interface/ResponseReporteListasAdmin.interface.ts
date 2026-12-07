import type { Monedas } from "../../../interfaces/generales.interface";

export interface ResponseReporteListaAdminInterface {
  taquillaId: number;
  nombreTaquilla: string;
  totalesPorMoneda: TotalesPorMoneda[];
}

export interface TotalesPorMoneda {
  moneda: Monedas;
  totalMonto: number;
  cantidadListas: number;
}
