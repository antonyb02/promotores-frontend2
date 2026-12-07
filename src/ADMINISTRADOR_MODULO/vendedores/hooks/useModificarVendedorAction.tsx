import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { modificarVendedorAction } from "../actions/modificar-vendedor.action";

export const useModificarVendedor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: modificarVendedorAction,
    onSuccess: (data, variables) => {
      // 1. Refresca la tabla principal
      queryClient.invalidateQueries({
        queryKey: ["filterVendedores"],
      });

      // 2. Refresca la caché individual de este Vendedor específico
      queryClient.invalidateQueries({
        queryKey: ["vendedor", String(variables.id)],
      });

      toast.success(`Vendedor ${data.nombre ?? ""} modificado exitosamente`);
    },
    onError: (error) => {
      toast.error(error.message || "No se pudo modificar el vendedor");
    },
  });
};
