import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { crearSorteoAction } from "../actions/crear-sorteo.action";

export const useCrearSorteo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: crearSorteoAction,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["filterSorteos"],
      });
      const message =
        data.nombreSorteo && data.horaSorteo
          ? data.nombreSorteo + " " + data.horaSorteo
          : undefined;
      toast.success(`Sorteo ${message ?? ""} creado exitosamente `);
    },
    onError: (error) => {
      // Muestra el error exacto capturado en tu action
      toast.error(error.message || "No se pudo crear el vendedor");
    },
  });
};
