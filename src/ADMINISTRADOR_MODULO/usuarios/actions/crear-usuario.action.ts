import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";
import type { UsuarioSchemaType } from "../zod/usuario.schema.zod";
import type { ResponseCrearUsuarioInterface } from "../interfaces/ResponseCrearUsuarioInterface";

export const crearUsuarioAction = async (
  form: UsuarioSchemaType,
): Promise<ResponseCrearUsuarioInterface> => {
  try {
    const { data } = await ServidorApi.post<ResponseCrearUsuarioInterface>(
      `/usuarios/`,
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

    throw new Error("Ocurrió un error inesperado al crear el usuario", {
      cause: error,
    });
  }
};
