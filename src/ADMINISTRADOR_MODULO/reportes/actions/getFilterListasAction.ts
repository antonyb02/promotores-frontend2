// actions/getFilterListasAction.ts
import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";
import type { FiltrosReporteAdmin } from "../interface/ResponseReporteAdmin.interface";
import type { ResponseReporteListaAdminInterface } from "../interface/ResponseReporteListasAdmin.interface";

export interface OpcionesGetListasAdminFilterAction extends FiltrosReporteAdmin {
  page?: number;
  limit?: number;
}

export const getListasAdminFilterAction = async (
  query: OpcionesGetListasAdminFilterAction,
): Promise<ResponseReporteListaAdminInterface[]> => {
  const cleanParams = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== "" && value !== undefined,
    ),
  );

  try {
    // Ajusta la ruta exacta si tu endpoint de resumen admin tiene otro nombre (ej. "/listas/reporte-admin")
    const { data } = await ServidorApi.get<
      ResponseReporteListaAdminInterface[]
    >("/listas/resumen-taquillas", {
      params: cleanParams,
    });
    console.log(data);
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
      "Ocurrió un error inesperado al obtener el reporte de taquillas",
      { cause: error },
    );
  }
};
