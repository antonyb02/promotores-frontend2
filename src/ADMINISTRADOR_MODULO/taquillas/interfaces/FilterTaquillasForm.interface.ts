import type { EstatusUsuario } from "../../../interfaces/generales.interface";

export interface FilterTaquillasFormInterface {
  nombreTaquilla: string;
  usuario: string;
  estatus: EstatusUsuario | "";
}
