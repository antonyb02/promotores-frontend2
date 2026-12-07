import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  filterUsuariosAction,
  type OpcionesFilterUsuariosAction,
} from "../actions/filter-usuarios.actions";

export const useFilterUsuarios = (opciones: OpcionesFilterUsuariosAction) => {
  return useQuery({
    queryKey: ["filterUsuarios", opciones],
    queryFn: () => filterUsuariosAction(opciones),
    staleTime: 1000 * 10 * 60,
    placeholderData: keepPreviousData,
  });
};
