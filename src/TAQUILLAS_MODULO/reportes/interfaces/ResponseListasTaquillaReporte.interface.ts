import type {
  EstatusLista,
  LetrasListas,
  Monedas,
} from "../../../interfaces/generales.interface";

export interface ResponseListasTaquillaReporteInterface {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  resumenMonedas: ResumenMoneda[];
  listas: Lista[];
}

export interface Lista {
  id: number;
  monto: string;
  moneda: Monedas;
  createdAt: Date;
  estatus: EstatusLista;
  titulo: string;
  letra: LetrasListas;
  sorteo: Sorteo;
  vendedor: Vendedor;
  creadoPorTaquilla: CreadoPorTaquilla;
}

export interface CreadoPorTaquilla {
  id: number;
  nombreTaquilla: string;
}

export interface Sorteo {
  id: number;
  nombreSorteo: string;
  horaSorteo: string;
}

export interface Vendedor {
  id: number;
  nombre: string;
  cedula: string;
  tipoCedula: string;
}

export interface ResumenMoneda {
  moneda: string;
  totalMonto: number;
  cantidadListas: number;
}
