import type { EstatusUsuario } from "../../../interfaces/usuarios.interface";
import type { DiaSemana } from "../zod/sorteo.schema.zod";

export interface ResponseCrearSorteoInterface {
  id: number;
  nombreSorteo: string;
  estatus: EstatusUsuario;
  createdAt: Date;
  updatedAt: Date;
  horaSorteo: string;
  diasDisponibles: DiaSemana[];
}
