import { isAxiosError } from "axios";
import type { EstatusUsuario } from "../../../interfaces/generales.interface";
import type { TipoCedula } from "../../../interfaces/vendedores.interface";
import type { ResponseFilterVendedoresInterface } from "../interfaces/ResponseFilterVendedores.interface";
import type { tipoFuente } from "../interfaces/tipoFuente.interface";
import { getApiByTipo } from "../../../functionsAux/getApiByTipo";

export interface OpcionesFilterVendedorAction {
  page: number;
  limit: number;
  nombre?: string;
  cedula?: string;
  estatus?: EstatusUsuario;
  tipoCedula?: TipoCedula;
  telefono?: string;
}

interface options {
  query: OpcionesFilterVendedorAction;
  tipo: tipoFuente;
}

export const filterVendedoresAction = async ({
  query,
  tipo,
}: options): Promise<ResponseFilterVendedoresInterface> => {
  const cleanParams = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== "" && value !== undefined,
    ),
  );
  const api = getApiByTipo(tipo);

  try {
    const { data } = await api.get<ResponseFilterVendedoresInterface>(
      "/vendedores/",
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

    throw new Error("Ocurrió un error inesperado al filtrar los vendedores", {
      cause: error,
    });
  }
};
