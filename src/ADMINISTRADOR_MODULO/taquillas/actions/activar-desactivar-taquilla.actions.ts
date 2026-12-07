import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";

export interface OpcionesActivarDesactivarSuspenderTaquilla {
  to: "activar" | "desactivar" | "suspender";
  id: number;
}

export const activarDesactivarTaquillasAction = async ({
  id,
  to,
}: OpcionesActivarDesactivarSuspenderTaquilla) => {
  try {
    const { data } = await ServidorApi.patch(`/taquillas/${to}/${id}`);
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      const serverMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Error al conectar con el servidor";
      throw new Error(serverMessage, { cause: error });
    }

    throw new Error("Ocurrió un error inesperado al modificar la Taquilla", {
      cause: error,
    });
  }
};
