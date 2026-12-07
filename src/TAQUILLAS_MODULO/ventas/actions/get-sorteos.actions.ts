import { isAxiosError } from "axios";
import { TaquillaApi } from "../../../api/ServerApi";
import type { ResponseFilterSorteosInterface } from "../../../ADMINISTRADOR_MODULO/sorteos/interfaces/ResponseFilterSorteos.interface";

export interface OpcionesGetSorteoAction {
  page: number;
  limit: number;
}

export const getSorteosAction = async (
  query: OpcionesGetSorteoAction,
): Promise<ResponseFilterSorteosInterface> => {
  const cleanParams = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== "" && value !== undefined,
    ),
  );

  try {
    const { data } = await TaquillaApi.get<ResponseFilterSorteosInterface>(
      "/sorteos/",
      {
        params: { ...cleanParams, estatus: "ACTIVO" },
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
