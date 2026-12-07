import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";
import type { ResponseFilterUsuariosInterface } from "../interfaces/ResponseFilterUsuarios.interface";
import type {
  EstatusUsuario,
  RolesUsuario,
} from "../../../interfaces/generales.interface";

export interface OpcionesFilterUsuariosAction {
  page: number;
  limit: number;
  nombre?: string;
  apellido?: string;
  usuario?: string;
  correo?: string;
  rol?: RolesUsuario;
  estatus?: EstatusUsuario;
  permisos?: string;
}

export const filterUsuariosAction = async (
  query: OpcionesFilterUsuariosAction,
): Promise<ResponseFilterUsuariosInterface> => {
  const cleanParams = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== "" && value !== undefined,
    ),
  );

  try {
    const { data } = await ServidorApi.get<ResponseFilterUsuariosInterface>(
      "/usuarios/",
      {
        params: cleanParams,
      },
    );
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      const serverMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Error al conectar con el servidor";
      throw new Error(serverMessage, { cause: error });
    }

    throw new Error("Ocurrió un error inesperado al filtrar los usuarios", {
      cause: error,
    });
  }
};
