import type { EstatusUsuario } from "../../../interfaces/generales.interface";

export interface ResponseFilterSorteosInterface {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  sorteos: Sorteo[];
}

export interface Sorteo {
  id: number;
  nombreSorteo: string;
  horaSorteo: string;
  estatus: EstatusUsuario;
  createdAt: Date;
  updatedAt: Date;
}
