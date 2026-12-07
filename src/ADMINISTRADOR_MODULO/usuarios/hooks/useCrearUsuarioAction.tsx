import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { crearUsuarioAction } from "../actions/crear-usuario.action";

export const useCrearUsuarios = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: crearUsuarioAction,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["filterUsuarios"],
      });

      toast.success(`Usuario ${data.usuario} creado exitosamente `);
    },
    onError: (error) => {
      // Muestra el error exacto capturado en tu action
      toast.error(error.message || "No se pudo crear el usuario");
    },
  });
};
