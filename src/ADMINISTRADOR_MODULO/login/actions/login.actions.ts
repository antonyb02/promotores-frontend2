import { isAxiosError } from "axios";
import { ServidorApi } from "../../../api/ServerApi";
import type { LoginResponseInterface } from "../interfaces/LoginResponse.interface";
import type { UserFormInterface } from "../interfaces/UserForm.interface";

export const loginAction = async (
  form: UserFormInterface,
): Promise<LoginResponseInterface> => {
  const usuarioLimpio = form.usuario.trim();
  const passwordLimpia = form.password.trim();

  if (!usuarioLimpio) throw new Error("El usuario es requerido");
  if (!passwordLimpia) throw new Error("La contraseña es requerida");

  try {
    const { data } = await ServidorApi.post<LoginResponseInterface>("/login", {
      usuario: usuarioLimpio,
      password: passwordLimpia,
    });

    // Opcional: guardar el token aquí si LoginResponseInterface trae la propiedad token
    // if (data.token) sessionStorage.setItem("token", data.token);

    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      // Extrae el mensaje del backend (ajusta "message" si tu API usa "msg" o "error")
      const serverMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Error al conectar con el servidor";
      throw new Error(serverMessage, { cause: error });
    }

    throw new Error("Ocurrió un error inesperado al iniciar sesión", {
      cause: error,
    });
  }
};
