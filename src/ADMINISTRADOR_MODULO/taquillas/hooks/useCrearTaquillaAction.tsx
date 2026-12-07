import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { crearTaquillaAction } from "../actions/crear-taquilla.action";

export const useCrearTaquilla = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: crearTaquillaAction,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["filterTaquillas"],
      });

      toast.success(
        `Taquilla ${data.nombreTaquilla ?? ""} creada exitosamente `,
      );
    },
    onError: (error) => {
      // Muestra el error exacto capturado en tu action
      toast.error(error.message || "No se pudo crear la Taquilla");
    },
  });
};
