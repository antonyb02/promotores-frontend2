import type { EstatusUsuario } from "../../../interfaces/generales.interface";
import type { TipoCedula } from "../../../interfaces/vendedores.interface";

export interface FilterVendedoresFormInterface {
  nombre: string;
  cedula: string;
  telefono: string;
  estatus: EstatusUsuario | "";
  tipoCedula: TipoCedula | "";
}
