import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { activarDesactivarVendedoresAction } from "../actions/activar-desactivar-vendedor.actions";

export const useActivarDesactivarSuspenderVendedores = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: activarDesactivarVendedoresAction,
    onSuccess: (data, variables) => {
      // 1. Refresca la tabla automáticamente
      queryClient.invalidateQueries({
        queryKey: ["filterVendedores"],
      });

      // 2. Muestra el mensaje que venga del backend o uno personalizado según la acción
      const mensajesPorAccion = {
        activar: "Vendedor activado correctamente",
        desactivar: "Vendedor desactivado correctamente",
        suspender: "Vendedor suspendido correctamente",
      };

      toast.success(data?.message || mensajesPorAccion[variables.to]);
    },
    onError: (error) => {
      // Muestra el error exacto capturado en tu action
      toast.error(error.message || "No se pudo actualizar el vendedor");
    },
  });
};
