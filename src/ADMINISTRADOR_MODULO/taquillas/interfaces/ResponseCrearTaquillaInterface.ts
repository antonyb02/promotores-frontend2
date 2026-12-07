import type { EstatusUsuario } from "../../../interfaces/generales.interface";

export interface ResponseCrearTaquillaInterface {
  id: number;
  nombreTaquilla: string;
  usuario: string;
  estatus: EstatusUsuario;
  createdAt: Date;
  updatedAt: Date;
}
