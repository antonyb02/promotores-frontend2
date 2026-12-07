import { isAxiosError } from "axios";
import { getApiByTipo } from "../../../functionsAux/getApiByTipo";
import type { tipoFuente } from "../interfaces/tipoFuente.interface";
interface options {
  id: number;
  tipo: tipoFuente;
}
export const getVendedorPorId = async ({ id, tipo }: options) => {
  try {
    const api = getApiByTipo(tipo);

    const { data } = await api.get(`/vendedores/${id}`);
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      const serverMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Error al conectar con el servidor";
      throw new Error(serverMessage, { cause: error });
    }

    throw new Error("Ocurrió un error inesperado al traer el vendedor", {
      cause: error,
    });
  }
};
