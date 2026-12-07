import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";

export interface OpcionesActivarDesactivarSuspenderSorteo {
  to: "activar" | "desactivar" | "suspender";
  id: number;
}

export const activarDesactivarSorteosAction = async ({
  id,
  to,
}: OpcionesActivarDesactivarSuspenderSorteo) => {
  try {
    const { data } = await ServidorApi.patch(`/sorteos/${to}/${id}`);
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      const serverMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Error al conectar con el servidor";
      throw new Error(serverMessage, { cause: error });
    }

    throw new Error("Ocurrió un error inesperado al modificar el Sorteo", {
      cause: error,
    });
  }
};
