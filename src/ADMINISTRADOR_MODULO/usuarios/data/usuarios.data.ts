import type { SelectOption } from "../../../share/components/SelectShared";

export const ROLES_USUARIO: SelectOption[] = [
  { label: "Super Admin", value: "SUPERADMIN" },
  { label: "Admin", value: "ADMIN" },
  { label: "Tecnico", value: "TECNICO" },
  { label: "Operador", value: "OPERADOR" },
  { label: "Consulta", value: "CONSULTA" },
];
export const ESTATUS_USUARIO: SelectOption[] = [
  { label: "Activo", value: "ACTIVO" },
  { label: "Inactivo", value: "INACTIVO" },
  { label: "Suspendido", value: "SUSPENDIDO" },
];
export const PERMISOS_DISPONIBLES = [
  { id: "usuarios:leer", label: "Ver usuarios", grupo: "Usuarios" },
  { id: "usuarios:crear", label: "Crear usuarios", grupo: "Usuarios" },
  { id: "usuarios:modificar", label: "Editar usuarios", grupo: "Usuarios" },
  { id: "usuarios:eliminar", label: "Eliminar usuarios", grupo: "Usuarios" },
  { id: "taquillas:leer", label: "Ver taquillas", grupo: "Taquillas" },
  { id: "taquillas:crear", label: "Crear taquillas", grupo: "Taquillas" },
  { id: "taquillas:modificar", label: "Editar taquillas", grupo: "Taquillas" },
  { id: "taquillas:eliminar", label: "Eliminar taquillas", grupo: "Taquillas" },
  { id: "listas:leer", label: "Ver listas", grupo: "Listas" },
  { id: "sorteos:leer", label: "Ver sorteos", grupo: "Sorteos" },
  { id: "sorteos:crear", label: "Crear sorteos", grupo: "Sorteos" },
  { id: "sorteos:modificar", label: "Editar sorteos", grupo: "Sorteos" },
  { id: "sorteos:eliminar", label: "Eliminar sorteos", grupo: "Sorteos" },
  { id: "vendedores:leer", label: "Ver vendedores", grupo: "Vendedores" },
  { id: "vendedores:crear", label: "Crear vendedores", grupo: "Vendedores" },
  {
    id: "vendedores:modificar",
    label: "Editar vendedores",
    grupo: "Vendedores",
  },
  {
    id: "vendedores:eliminar",
    label: "Eliminar vendedores",
    grupo: "Vendedores",
  },
];
