// actions/crear-lista.action.ts
import { isAxiosError } from "axios";
import { TaquillaApi } from "../../../api/ServerApi";
import type { ListaSchemaType } from "../zod/lista.schema.zod";

// Omitimos 'imagen' del tipo que va hacia el servidor
export type CrearListaPayload = Omit<ListaSchemaType, "imagen">;

export const crearListaAction = async (form: CrearListaPayload) => {
  try {
    const { data } = await TaquillaApi.post("/listas/", {
      ...form,
      monto: form.monto * 12,
    });
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      const serverMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Error al conectar con el servidor";
      throw new Error(serverMessage, { cause: error });
    }
    throw new Error("Ocurrió un error inesperado al crear la lista", {
      cause: error,
    });
  }
};
