import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  getSorteosAction,
  type OpcionesGetSorteoAction,
} from "../actions/get-sorteos.actions";

export const useGetSorteos = (opciones: OpcionesGetSorteoAction) => {
  return useQuery({
    queryKey: ["getSorteos", opciones],
    queryFn: () => getSorteosAction(opciones),
    staleTime: 1000 * 10 * 60,
    placeholderData: keepPreviousData,
  });
};
