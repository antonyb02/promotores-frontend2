import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";
import type { UsuarioSchemaType } from "../zod/usuario.schema.zod";
import type { ResponseCrearUsuarioInterface } from "../interfaces/ResponseCrearUsuarioInterface";

export interface ModificarUsuarioParams {
  id: number | string;
  form: UsuarioSchemaType;
}

export const modificarUsuarioAction = async ({
  id,
  form,
}: ModificarUsuarioParams): Promise<ResponseCrearUsuarioInterface> => {
  try {
    const { data } = await ServidorApi.put<ResponseCrearUsuarioInterface>(
      `/usuarios/${id}`,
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

    throw new Error("Ocurrió un error inesperado al modificar el usuario", {
      cause: error,
    });
  }
};
