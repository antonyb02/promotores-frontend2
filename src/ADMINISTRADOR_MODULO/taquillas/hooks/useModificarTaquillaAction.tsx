import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { modificarTaquillaAction } from "../actions/modificar-taquilla.action";

export const useModificarTaquilla = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: modificarTaquillaAction,
    onSuccess: (data, variables) => {
      // 1. Refresca la tabla principal
      queryClient.invalidateQueries({
        queryKey: ["filterTaquillas"],
      });

      // 2. Refresca la caché individual de este Taquilla específico
      queryClient.invalidateQueries({
        queryKey: ["taquilla", String(variables.id)],
      });

      toast.success(`taquilla ${data.nombreTaquilla} modificada exitosamente`);
    },
    onError: (error) => {
      toast.error(error.message || "No se pudo modificar la taquilla");
    },
  });
};
