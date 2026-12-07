import type { EstatusUsuario } from "../../../interfaces/generales.interface";
import type { TipoCedula } from "../../../interfaces/vendedores.interface";

export interface ResponseCrearVendedorInterface {
  id: number;
  nombre: string;
  estatus: EstatusUsuario;
  createdAt: Date;
  cedula: string;
  telefono: string;
  tipoCedula: TipoCedula;
}
