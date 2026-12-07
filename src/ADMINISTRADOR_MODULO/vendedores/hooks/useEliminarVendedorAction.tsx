import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { eliminarVendedorAction } from "../actions/eliminar-vendedor.action";

export const useEliminarVendedores = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: eliminarVendedorAction,
    onSuccess: (data) => {
      // 1. Refresca la tabla automáticamente
      queryClient.invalidateQueries({
        queryKey: ["filterVendedores"],
      });

      // 2. Muestra el mensaje que venga del backend o uno personalizado según la acción

      toast.success(data?.message || `Vendedor eliminado`);
    },
    onError: (error) => {
      // Muestra el error exacto capturado en tu action
      toast.error(error.message || "No se pudo eliminar el vendedor");
    },
  });
};
