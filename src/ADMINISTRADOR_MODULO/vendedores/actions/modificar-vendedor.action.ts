import { isAxiosError } from "axios";
import type { VendedorSchemaType } from "../zod/vendedor.schema.zod";
import type { ResponseCrearVendedorInterface } from "../interfaces/ResponseCrearVendedorInterface";
import type { tipoFuente } from "../interfaces/tipoFuente.interface";
import { getApiByTipo } from "../../../functionsAux/getApiByTipo";

export interface ModificarVendedorParams {
  id: number | string;
  form: VendedorSchemaType;
  tipo: tipoFuente;
}

export const modificarVendedorAction = async ({
  id,
  form,
  tipo,
}: ModificarVendedorParams): Promise<ResponseCrearVendedorInterface> => {
  const api = getApiByTipo(tipo);

  try {
    const { data } = await api.put<ResponseCrearVendedorInterface>(
      `/vendedores/${id}`,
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

    throw new Error("Ocurrió un error inesperado al modificar el vendedor", {
      cause: error,
    });
  }
};
