import type {
  EstatusUsuario,
  RolesUsuario,
} from "../../../interfaces/usuarios.interface";

export interface LoginResponseInterface {
  usuario: Usuario;
  token: string;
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
}
