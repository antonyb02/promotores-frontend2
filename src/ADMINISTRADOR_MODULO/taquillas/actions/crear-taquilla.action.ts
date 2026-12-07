import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";
import type { TaquillaSchemaType } from "../zod/taquilla.schema.zod";
import type { ResponseCrearTaquillaInterface } from "../interfaces/ResponseCrearTaquillaInterface";

export const crearTaquillaAction = async (
  form: TaquillaSchemaType,
): Promise<ResponseCrearTaquillaInterface> => {
  try {
    const { data } = await ServidorApi.post<ResponseCrearTaquillaInterface>(
      `/taquillas/`,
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

    throw new Error("Ocurrió un error inesperado al crear la Taquilla", {
      cause: error,
    });
  }
};
