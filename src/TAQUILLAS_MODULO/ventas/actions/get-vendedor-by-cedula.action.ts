import { isAxiosError } from "axios";
import { TaquillaApi } from "../../../api/ServerApi";
import type { TipoCedula } from "../../../interfaces/vendedores.interface";
import type { ResponseCrearVendedorInterface } from "../../../ADMINISTRADOR_MODULO/vendedores/interfaces/ResponseCrearVendedorInterface";

export const getVendedorCedulaAction = async (
  cedula: string,
  tipoCedula: TipoCedula,
): Promise<ResponseCrearVendedorInterface> => {
  try {
    const { data } = await TaquillaApi.get<ResponseCrearVendedorInterface>(
      `/vendedores/${tipoCedula}/${cedula}`,
    );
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

    throw new Error("Ocurrió un error inesperado al obtener la cedula", {
      cause: error,
    });
  }
};
