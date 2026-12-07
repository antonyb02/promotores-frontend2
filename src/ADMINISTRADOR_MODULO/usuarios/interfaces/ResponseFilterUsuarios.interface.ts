import type { RolesUsuario } from "../../../interfaces/generales.interface";
import type { EstatusUsuario } from "../../../interfaces/usuarios.interface";

export interface ResponseFilterUsuariosInterface {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  usuarios: Usuario[];
}

export interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  usuario: string;
  rol: RolesUsuario;
  permisos: string[];
  estatus: EstatusUsuario;
  createdAt: Date;
  updatedAt: Date;
}
