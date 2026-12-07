import type { EstatusUsuario } from "../../../interfaces/generales.interface";
import type { TipoCedula } from "../../../interfaces/vendedores.interface";

export interface ResponseFilterVendedoresInterface {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  vendedores: Vendedor[];
}

export interface Vendedor {
  id: number;
  nombre: string;
  estatus: EstatusUsuario;
  createdAt: Date;
  cedula: string;
  telefono: string;
  tipoCedula: TipoCedula;
  updatedAt: Date;
}
