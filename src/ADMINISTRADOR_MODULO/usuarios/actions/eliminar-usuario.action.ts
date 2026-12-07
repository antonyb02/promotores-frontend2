import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";

export const eliminarUsuarioAction = async (id: number) => {
  try {
    const { data } = await ServidorApi.delete(`/usuarios/${id}`);
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      const serverMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Error al conectar con el servidor";
      throw new Error(serverMessage, { cause: error });
    }

    throw new Error("Ocurrió un error inesperado al eliminar el usuario", {
      cause: error,
    });
  }
};
