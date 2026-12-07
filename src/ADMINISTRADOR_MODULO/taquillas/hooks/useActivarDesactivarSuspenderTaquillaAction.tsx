import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { activarDesactivarTaquillasAction } from "../actions/activar-desactivar-taquilla.actions";

export const useActivarDesactivarSuspenderTaquillas = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: activarDesactivarTaquillasAction,
    onSuccess: (data, variables) => {
      // 1. Refresca la tabla automáticamente
      queryClient.invalidateQueries({
        queryKey: ["filterTaquillas"],
      });

      // 2. Muestra el mensaje que venga del backend o uno personalizado según la acción
      const mensajesPorAccion = {
        activar: "Taquilla activada correctamente",
        desactivar: "Taquilla desactivada correctamente",
        suspender: "Taquilla suspendida correctamente",
      };

      toast.success(data?.message || mensajesPorAccion[variables.to]);
    },
    onError: (error) => {
      // Muestra el error exacto capturado en tu action
      toast.error(error.message || "No se pudo actualizar la Taquilla");
    },
  });
};
