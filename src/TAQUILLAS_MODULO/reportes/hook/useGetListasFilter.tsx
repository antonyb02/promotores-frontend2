import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  getListasFilterAction,
  type OpcionesGetListasFilterAction,
} from "../actions/getFilterListasAction";

export const useGetListasFilter = (opciones: OpcionesGetListasFilterAction) => {
  return useQuery({
    queryKey: ["filterListasTaquilla", opciones],
    queryFn: () => getListasFilterAction(opciones),
    staleTime: 1000 * 10 * 60,
    placeholderData: keepPreviousData,
  });
};
