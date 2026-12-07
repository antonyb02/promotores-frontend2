import type {
  EstatusUsuario,
  RolesUsuario,
} from "../../../interfaces/generales.interface";

export interface FilterUsuariosFormInterface {
  nombre: string;
  apellido: string;
  usuario: string;
  correo: string;
  rol: RolesUsuario | "";
  estatus: EstatusUsuario | "";
  permisos: string;
}
