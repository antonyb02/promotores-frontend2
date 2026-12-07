export type Monedas = "BS" | "USD" | "COP" | "BRL" | "EUR";

export interface Credenciales {
  usuario: string;
  password: string;
}

export type RolesUsuario =
  | "SUPERADMIN"
  | "TECNICO"
  | "ADMIN"
  | "OPERADOR"
  | "CONSULTA";

export type EstatusUsuario = "ACTIVO" | "INACTIVO" | "SUSPENDIDO";
export type EstatusLista = "ACTIVO" | "NULO";

export interface UsuarioAuthInterface {
  id: number;
  usuario: string;
  rol: string;
  permisos: string[];
}

export type LetrasListas = "A" | "B" | "C";
