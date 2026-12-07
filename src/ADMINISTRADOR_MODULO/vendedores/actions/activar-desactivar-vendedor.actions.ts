import { isAxiosError } from "axios";
import { getApiByTipo } from "../../../functionsAux/getApiByTipo";
import type { tipoFuente } from "../interfaces/tipoFuente.interface";

export interface OpcionesActivarDesactivarSuspenderVendedor {
  to: "activar" | "desactivar" | "suspender";
  id: number;
  tipo: tipoFuente;
}

export const activarDesactivarVendedoresAction = async ({
  id,
  to,
  tipo,
}: OpcionesActivarDesactivarSuspenderVendedor) => {
  const api = getApiByTipo(tipo);

  try {
    const { data } = await api.patch(`/vendedores/${to}/${id}`);
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      const serverMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Error al conectar con el servidor";
      throw new Error(serverMessage, { cause: error });
    }

    throw new Error("Ocurrió un error inesperado al modificar el Vendedor", {
      cause: error,
    });
  }
};
