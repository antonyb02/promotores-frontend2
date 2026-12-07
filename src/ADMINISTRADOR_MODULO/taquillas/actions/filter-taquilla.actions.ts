import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";
import type { EstatusUsuario } from "../../../interfaces/generales.interface";
import type { ResponseFilterTaquillasInterface } from "../interfaces/ResponseFilterTaquillas.interface";

export interface OpcionesFilterTaquillaAction {
  page: number;
  limit: number;
  nombreTaquilla?: string;
  usuario?: string;
  estatus?: EstatusUsuario;
}

export const filterTaquillasAction = async (
  query: OpcionesFilterTaquillaAction,
): Promise<ResponseFilterTaquillasInterface> => {
  const cleanParams = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== "" && value !== undefined,
    ),
  );

  try {
    const { data } = await ServidorApi.get<ResponseFilterTaquillasInterface>(
      "/taquillas/",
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

    throw new Error("Ocurrió un error inesperado al filtrar las taquillas", {
      cause: error,
    });
  }
};
