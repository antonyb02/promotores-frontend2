import { isAxiosError } from "axios";
import type { UserFormInterface } from "../interfaces/UserForm.interface";
import { TaquillaApi } from "../../../api/ServerApi";
import type { LoginResponseTaquillaInterface } from "../interfaces/LoginResponse.interface";

export const loginAction = async (
  form: UserFormInterface,
): Promise<LoginResponseTaquillaInterface> => {
  const usuarioLimpio = form.usuario.trim();
  const passwordLimpia = form.password.trim();

  if (!usuarioLimpio) throw new Error("El usuario es requerido");
  if (!passwordLimpia) throw new Error("La contraseña es requerida");

  try {
    const { data } = await TaquillaApi.post<LoginResponseTaquillaInterface>(
      "/login/taquillas",
      {
        usuario: usuarioLimpio,
        password: passwordLimpia,
      },
    );
    console.log(data);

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
