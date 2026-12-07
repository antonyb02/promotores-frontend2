import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { activarDesactivarSorteosAction } from "../actions/activar-desactivar-sorteo.actions";

export const useActivarDesactivarSuspenderSorteos = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: activarDesactivarSorteosAction,
    onSuccess: (data, variables) => {
      // 1. Refresca la tabla automáticamente
      queryClient.invalidateQueries({
        queryKey: ["filterSorteos"],
      });

      // 2. Muestra el mensaje que venga del backend o uno personalizado según la acción
      const mensajesPorAccion = {
        activar: "Sorteo activado correctamente",
        desactivar: "Sorteo desactivado correctamente",
        suspender: "Sorteo suspendido correctamente",
      };

      toast.success(data?.message || mensajesPorAccion[variables.to]);
    },
    onError: (error) => {
      // Muestra el error exacto capturado en tu action
      toast.error(error.message || "No se pudo actualizar el sorteo");
    },
  });
};
