import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { eliminarSorteoAction } from "../actions/eliminar-sorteo.action";

export const useEliminarSorteos = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: eliminarSorteoAction,
    onSuccess: (data) => {
      // 1. Refresca la tabla automáticamente
      queryClient.invalidateQueries({
        queryKey: ["filterSorteos"],
      });

      // 2. Muestra el mensaje que venga del backend o uno personalizado según la acción

      toast.success(data?.message || `Sorteo eliminado`);
    },
    onError: (error) => {
      // Muestra el error exacto capturado en tu action
      toast.error(error.message || "No se pudo eliminar el sorteo");
    },
  });
};
