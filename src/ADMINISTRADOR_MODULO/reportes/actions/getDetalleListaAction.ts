// actions/getDetalleListasTaquillaAdminAction.ts
import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";
import type { FiltrosReporteAdmin } from "../interface/ResponseReporteAdmin.interface";
import type { Monedas } from "../../../interfaces/generales.interface";
import type { ResponseListasTaquillaReporteInterface } from "../../../TAQUILLAS_MODULO/reportes/interfaces/ResponseListasTaquillaReporte.interface";

export interface OpcionesDetalleListasAdmin extends FiltrosReporteAdmin {
  taquillaId: string;
  moneda: Monedas;
  page: number;
  limit: number;
}

export const getDetalleListasTaquillaAdminAction = async (
  query: OpcionesDetalleListasAdmin,
): Promise<ResponseListasTaquillaReporteInterface> => {
  const cleanParams = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== "" && value !== undefined,
    ),
  );

  try {
    const { data } =
      await ServidorApi.get<ResponseListasTaquillaReporteInterface>(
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
      "Ocurrió un error inesperado al cargar el detalle de la taquilla",
      { cause: error },
    );
  }
};
