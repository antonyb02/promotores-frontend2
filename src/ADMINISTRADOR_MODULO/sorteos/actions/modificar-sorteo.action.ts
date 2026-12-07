import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";
import type { SorteoSchemaType } from "../zod/sorteo.schema.zod";
import type { ResponseCrearSorteoInterface } from "../interfaces/ResponseCrearSorteoInterface";

export interface ModificarSorteoParams {
  id: number | string;
  form: SorteoSchemaType;
}

export const modificarSorteoAction = async ({
  id,
  form,
}: ModificarSorteoParams): Promise<ResponseCrearSorteoInterface> => {
  try {
    const { data } = await ServidorApi.put<ResponseCrearSorteoInterface>(
      `/sorteos/${id}`,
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

    throw new Error("Ocurrió un error inesperado al modificar el sorteo", {
      cause: error,
    });
  }
};
