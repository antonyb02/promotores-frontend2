import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";
import type { EstatusUsuario } from "../../../interfaces/generales.interface";
import type { ResponseFilterSorteosInterface } from "../interfaces/ResponseFilterSorteos.interface";

export interface OpcionesFilterSorteoAction {
  page: number;
  limit: number;
  nombreSorteo?: string;
  horaSorteo?: string;
  estatus?: EstatusUsuario;
}

export const filterSorteosAction = async (
  query: OpcionesFilterSorteoAction,
): Promise<ResponseFilterSorteosInterface> => {
  const cleanParams = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== "" && value !== undefined,
    ),
  );

  try {
    const { data } = await ServidorApi.get<ResponseFilterSorteosInterface>(
      "/sorteos/",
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

    throw new Error("Ocurrió un error inesperado al filtrar los sorteos", {
      cause: error,
    });
  }
};
