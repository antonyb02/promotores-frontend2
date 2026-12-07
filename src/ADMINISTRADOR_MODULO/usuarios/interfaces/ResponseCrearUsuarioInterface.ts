import type { RolesUsuario } from "../../../interfaces/generales.interface";

export interface ResponseCrearUsuarioInterface {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  usuario: string;
  rol: RolesUsuario;
  permisos: string[];
  estatus: string;
  createdAt: Date;
  updatedAt: Date;
}
