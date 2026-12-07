import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";
import type { SorteoSchemaType } from "../zod/sorteo.schema.zod";
import type { ResponseCrearSorteoInterface } from "../interfaces/ResponseCrearSorteoInterface";

export const crearSorteoAction = async (
  form: SorteoSchemaType,
): Promise<ResponseCrearSorteoInterface> => {
  try {
    const { data } = await ServidorApi.post<ResponseCrearSorteoInterface>(
      `/sorteos/`,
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

    throw new Error("Ocurrió un error inesperado al crear el Sorteo", {
      cause: error,
    });
  }
};
