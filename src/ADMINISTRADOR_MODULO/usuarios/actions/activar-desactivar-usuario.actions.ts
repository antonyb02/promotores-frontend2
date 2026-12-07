import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";

export interface OpcionesActivarDesactivarSuspenderUsuario {
  to: "activar" | "desactivar" | "suspender";
  id: number;
}

export const activarDesactivarUsuariosAction = async ({
  id,
  to,
}: OpcionesActivarDesactivarSuspenderUsuario) => {
  try {
    const { data } = await ServidorApi.patch(`/usuarios/${to}/${id}`);
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      const serverMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Error al conectar con el servidor";
      throw new Error(serverMessage, { cause: error });
    }

    throw new Error("Ocurrió un error inesperado al modificar el usuario", {
      cause: error,
    });
  }
};
