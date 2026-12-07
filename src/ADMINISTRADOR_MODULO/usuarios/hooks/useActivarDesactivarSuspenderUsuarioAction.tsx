import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { activarDesactivarUsuariosAction } from "../actions/activar-desactivar-usuario.actions";

export const useActivarDesactivarSuspenderUsuarios = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: activarDesactivarUsuariosAction,
    onSuccess: (data, variables) => {
      // 1. Refresca la tabla automáticamente
      queryClient.invalidateQueries({
        queryKey: ["filterUsuarios"],
      });

      // 2. Muestra el mensaje que venga del backend o uno personalizado según la acción
      const mensajesPorAccion = {
        activar: "Usuario activado correctamente",
        desactivar: "Usuario desactivado correctamente",
        suspender: "Usuario suspendido correctamente",
      };

      toast.success(data?.message || mensajesPorAccion[variables.to]);
    },
    onError: (error) => {
      // Muestra el error exacto capturado en tu action
      toast.error(error.message || "No se pudo actualizar el usuario");
    },
  });
};
