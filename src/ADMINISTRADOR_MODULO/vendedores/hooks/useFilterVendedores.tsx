import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  filterVendedoresAction,
  type OpcionesFilterVendedorAction,
} from "../actions/filter-vendedor.actions";
import type { tipoFuente } from "../interfaces/tipoFuente.interface";

export const useFilterVendedores = (
  opciones: OpcionesFilterVendedorAction,
  tipo: tipoFuente,
) => {
  return useQuery({
    queryKey: ["filterVendedores", opciones, tipo],
    queryFn: () => filterVendedoresAction({ query: opciones, tipo }),
    staleTime: 1000 * 10 * 60,
    placeholderData: keepPreviousData,
  });
};
