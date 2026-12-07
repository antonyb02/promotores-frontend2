import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { crearVendedorAction } from "../actions/crear-vendedor.action";

export const useCrearVendedor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: crearVendedorAction,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["filterVendedores"],
      });

      toast.success(`Vendedor ${data.nombre ?? ""} creado exitosamente `);
    },
    onError: (error) => {
      // Muestra el error exacto capturado en tu action
      toast.error(error.message || "No se pudo crear el vendedor");
    },
  });
};
