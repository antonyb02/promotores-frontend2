import { isAxiosError } from "axios";
import type { VendedorSchemaType } from "../zod/vendedor.schema.zod";
import type { ResponseCrearVendedorInterface } from "../interfaces/ResponseCrearVendedorInterface";
import type { tipoFuente } from "../interfaces/tipoFuente.interface";
import { getApiByTipo } from "../../../functionsAux/getApiByTipo";

interface options {
  form: VendedorSchemaType;
  tipo: tipoFuente;
}

export const crearVendedorAction = async ({
  form,
  tipo,
}: options): Promise<ResponseCrearVendedorInterface> => {
  try {
    const api = getApiByTipo(tipo);

    const { data } = await api.post<ResponseCrearVendedorInterface>(
      `/vendedores/`,
      form,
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

    throw new Error("Ocurrió un error inesperado al crear el Vendedor", {
      cause: error,
    });
  }
};
