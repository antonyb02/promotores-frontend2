// actions/crear-lista.action.ts
import { isAxiosError } from "axios";
import { TaquillaApi } from "../../../api/ServerApi";

export const anularListaAction = async (id: number) => {
  try {
    const { data } = await TaquillaApi.delete(`/listas/${id}`);
    console.log(data);
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      const serverMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Error al conectar con el servidor";
      throw new Error(serverMessage, { cause: error });
    }
    throw new Error("Ocurrió un error inesperado al anular la lista", {
      cause: error,
    });
  }
};
