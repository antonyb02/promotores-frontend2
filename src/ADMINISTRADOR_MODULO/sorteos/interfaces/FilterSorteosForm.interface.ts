import type { EstatusUsuario } from "../../../interfaces/generales.interface";

export interface FilterSorteosFormInterface {
  nombreSorteo: string;
  horaSorteo: string;
  estatus: EstatusUsuario | "";
}
