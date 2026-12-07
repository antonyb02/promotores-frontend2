import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { eliminarTaquillaAction } from "../actions/eliminar-taquilla.action";

export const useEliminarTaquillas = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: eliminarTaquillaAction,
    onSuccess: (data) => {
      // 1. Refresca la tabla automáticamente
      queryClient.invalidateQueries({
        queryKey: ["filterTaquillas"],
      });

      // 2. Muestra el mensaje que venga del backend o uno personalizado según la acción

      toast.success(data?.message || `Taquilla eliminada`);
    },
    onError: (error) => {
      // Muestra el error exacto capturado en tu action
      toast.error(error.message || "No se pudo eliminar la Taquilla");
    },
  });
};
