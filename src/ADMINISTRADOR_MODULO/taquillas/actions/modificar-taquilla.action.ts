import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";
import type { TaquillaSchemaType } from "../zod/taquilla.schema.zod";

export interface ModificarTaquillaParams {
  id: number | string;
  form: TaquillaSchemaType;
}

export const modificarTaquillaAction = async ({
  id,
  form,
}: ModificarTaquillaParams) => {
  try {
    const { data } = await ServidorApi.put(`/taquillas/${id}`, form);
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
