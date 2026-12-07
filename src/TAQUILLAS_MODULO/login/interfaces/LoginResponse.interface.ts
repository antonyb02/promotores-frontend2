import type { EstatusUsuario } from "../../../interfaces/generales.interface";

export interface LoginResponseTaquillaInterface {
  usuario: Usuario;
  tokenTaquilla: string;
}

export interface Usuario {
  id: number;
  nombreTaquilla: string;
  usuario: string;
  estatus: EstatusUsuario;
  createdAt: Date;
  updatedAt: Date;
}
