import { isAxiosError } from "axios";
import type { tipoFuente } from "../interfaces/tipoFuente.interface";
import { getApiByTipo } from "../../../functionsAux/getApiByTipo";

interface options {
  id: number;
  tipo: tipoFuente;
}

export const eliminarVendedorAction = async ({ id, tipo }: options) => {
  try {
    const api = getApiByTipo(tipo);

    const { data } = await api.delete(`/vendedores/${id}`);
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      const serverMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Error al conectar con el servidor";
      throw new Error(serverMessage, { cause: error });
    }

    throw new Error("Ocurrió un error inesperado al eliminar el Vendedor", {
      cause: error,
    });
  }
};
