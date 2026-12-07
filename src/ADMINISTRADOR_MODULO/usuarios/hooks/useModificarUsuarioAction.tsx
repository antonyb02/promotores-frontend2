import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { modificarUsuarioAction } from "../actions/modificar-usuario.action";

export const useModificarUsuario = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: modificarUsuarioAction,
    onSuccess: (data, variables) => {
      // 1. Refresca la tabla principal
      queryClient.invalidateQueries({
        queryKey: ["filterUsuarios"],
      });

      // 2. Refresca la caché individual de este usuario específico
      queryClient.invalidateQueries({
        queryKey: ["usuario", String(variables.id)],
      });

      toast.success(`Usuario ${data.usuario} modificado exitosamente`);
    },
    onError: (error) => {
      toast.error(error.message || "No se pudo modificar el usuario");
    },
  });
};
