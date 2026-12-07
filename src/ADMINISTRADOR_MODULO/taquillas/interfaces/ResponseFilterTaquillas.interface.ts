import type { EstatusUsuario } from "../../../interfaces/generales.interface";

export interface ResponseFilterTaquillasInterface {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  taquillas: Taquilla[];
}

export interface Taquilla {
  id: number;
  nombreTaquilla: string;
  usuario: string;
  estatus: EstatusUsuario;
  createdAt: Date;
  updatedAt: Date;
}
