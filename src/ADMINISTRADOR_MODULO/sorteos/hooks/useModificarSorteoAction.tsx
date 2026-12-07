import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { modificarSorteoAction } from "../actions/modificar-sorteo.action";

export const useModificarSorteo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: modificarSorteoAction,
    onSuccess: (data, variables) => {
      // 1. Refresca la tabla principal
      queryClient.invalidateQueries({
        queryKey: ["filterSorteos"],
      });

      // 2. Refresca la caché individual de este Sorteo específico
      queryClient.invalidateQueries({
        queryKey: ["sorteo", String(variables.id)],
      });
      const message =
        data.nombreSorteo && data.horaSorteo
          ? data.nombreSorteo + " " + data.horaSorteo
          : undefined;

      toast.success(`Sorteo ${message ?? ""} modificado exitosamente`);
    },
    onError: (error) => {
      toast.error(error.message || "No se pudo modificar el sorteo");
    },
  });
};
