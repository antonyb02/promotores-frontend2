// hooks/useCrearLista.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { anularListaAction } from "../actions/anular-lista.action";

export const useAnularLista = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: anularListaAction,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["listasTaquilla"],
      });
      toast.success(data?.message || "Lista anulada exitosamente");
    },
    onError: (error) => {
      toast.error(error.message || "No se pudo anular la lista");
    },
  });
};
