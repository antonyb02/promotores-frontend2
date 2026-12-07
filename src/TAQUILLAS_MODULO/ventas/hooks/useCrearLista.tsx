// hooks/useCrearLista.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { crearListaAction } from "../actions/crear-lista.action";

export const useCrearLista = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: crearListaAction,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["listasTaquilla"],
      });
      toast.success(data?.message || "Lista generada exitosamente");
    },
    onError: (error) => {
      toast.error(error.message || "No se pudo generar la lista");
    },
  });
};
