import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { eliminarUsuarioAction } from "../actions/eliminar-usuario.action";

export const useEliminarUsuarios = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: eliminarUsuarioAction,
    onSuccess: (data) => {
      // 1. Refresca la tabla automáticamente
      queryClient.invalidateQueries({
        queryKey: ["filterUsuarios"],
      });

      // 2. Muestra el mensaje que venga del backend o uno personalizado según la acción

      toast.success(data?.message || `Usuario eliminado`);
    },
    onError: (error) => {
      // Muestra el error exacto capturado en tu action
      toast.error(error.message || "No se pudo eliminar el usuario");
    },
  });
};
