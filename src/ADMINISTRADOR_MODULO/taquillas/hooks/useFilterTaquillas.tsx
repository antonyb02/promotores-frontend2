import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  filterTaquillasAction,
  type OpcionesFilterTaquillaAction,
} from "../actions/filter-taquilla.actions";

export const useFilterTaquillas = (opciones: OpcionesFilterTaquillaAction) => {
  return useQuery({
    queryKey: ["filterTaquillas", opciones],
    queryFn: () => filterTaquillasAction(opciones),
    staleTime: 1000 * 10 * 60,
    placeholderData: keepPreviousData,
  });
};
