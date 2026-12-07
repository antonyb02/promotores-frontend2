import { toast } from "sonner";
import type { UserFormInterface } from "../interfaces/UserForm.interface";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useLoginAction } from "../hooks/useLoginAction";
import { useAuth } from "../../../auth/context/AuthContext"; // 👈 1. Importar useAuth
import { InputShared } from "../../../share/components/InputShared";

export const FormLogin = () => {
  const {
    handleSubmit,
    register,
    formState: { isValid, errors },
  } = useForm<UserFormInterface>({
    defaultValues: {
      password: "",
      usuario: "",
    },
    mode: "onChange",
  });

  const navigate = useNavigate();
  const { login } = useAuth(); // 👈 2. Extraer login del contexto
  const { isPending, mutate } = useLoginAction();

  const onSubmit = (form: UserFormInterface) => {
    mutate(form, {
      onSuccess: ({ token }) => {
        if (!token) {
          toast.error("No se recibió un token válido del servidor");
          return;
        }
        login(token); // 👈 3. Guarda en sessionStorage, decodifica el JWT y actualiza el estado global
        toast.success("Inicio de sesión exitoso", {
          position: "top-right",
        });
        navigate("/dashboard", { replace: true });
      },
      onError: (error) => {
        toast.error(error.message || "Error al iniciar sesión");
      },
    });
  };

  return (
    <form className="text-left" onSubmit={handleSubmit(onSubmit)}>
      <InputShared
        label="Usuario"
        placeholder="user01"
        type="text"
        {...register("usuario", { required: "El usuario es obligatorio" })}
      />
      {errors.usuario && (
        <p className="text-red-500 text-sm -mt-2 mb-3">
          {errors.usuario.message}
        </p>
      )}
      <InputShared
        label="Contraseña"
        placeholder="Contraseña"
        type="password"
        {...register("password", {
          required: "La contraseña es obligatoria",
          minLength: {
            value: 6,
            message: "La contraseña mínimo debe tener 6 caracteres",
          },
        })}
      />
      {errors.password && (
        <p className="text-red-500 text-sm -mt-2 mb-3">
          {errors.password.message}
        </p>
      )}

      <button
        type="submit"
        disabled={!isValid || isPending}
        className={`w-full py-3 px-4 mt-4 text-sm font-semibold text-white rounded-md transition ${
          isValid && !isPending
            ? "bg-indigo-500 hover:bg-indigo-600 cursor-pointer"
            : "bg-indigo-200 cursor-not-allowed"
        }`}
      >
        {isPending ? "Iniciando sesión..." : "Iniciar Sesión"}
      </button>
    </form>
  );
};
