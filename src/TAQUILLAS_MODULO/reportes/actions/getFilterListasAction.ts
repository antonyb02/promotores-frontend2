// actions/getFilterListasAction.ts
import { isAxiosError } from "axios";
import { TaquillaApi } from "../../../api/ServerApi";
import type { FiltrosLateralesReporte } from "../componentes/FormFiltrosTaquilla";
import type { ResponseListasTaquillaReporteInterface } from "../interfaces/ResponseListasTaquillaReporte.interface";

export interface OpcionesGetListasFilterAction extends FiltrosLateralesReporte {
  page: number;
  limit: number;
}

export const getListasFilterAction = async (
  query: OpcionesGetListasFilterAction,
): Promise<ResponseListasTaquillaReporteInterface> => {
  const cleanParams = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== "" && value !== undefined,
    ),
  );

  try {
    const { data } =
      await TaquillaApi.get<ResponseListasTaquillaReporteInterface>(
        "/listas/",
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

    throw new Error(
      "Ocurrió un error inesperado al filtrar las listas de la taquilla",
      {
        cause: error,
      },
    );
  }
};
