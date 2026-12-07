import type { RolesUsuario } from "../../../interfaces/generales.interface";

export interface UsuariosFormInterface {
  nombre: string;
  apellido: string;
  correo: string;
  usuario: string;
  password?: string;
  rol: RolesUsuario;
  permisos: string[];
}
