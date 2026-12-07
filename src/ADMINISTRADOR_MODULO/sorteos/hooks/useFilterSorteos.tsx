import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  filterSorteosAction,
  type OpcionesFilterSorteoAction,
} from "../actions/filter-sorteo.actions";

export const useFilterSorteos = (opciones: OpcionesFilterSorteoAction) => {
  return useQuery({
    queryKey: ["filterSorteos", opciones],
    queryFn: () => filterSorteosAction(opciones),
    staleTime: 1000 * 10 * 60,
    placeholderData: keepPreviousData,
  });
};
