import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  getListasAdminFilterAction,
  type OpcionesGetListasAdminFilterAction,
} from "../actions/getFilterListasAction";

export const useGetListasAdminFilter = (
  opciones: OpcionesGetListasAdminFilterAction,
) => {
  return useQuery({
    queryKey: ["filterListasAdmin", opciones],
    queryFn: () => getListasAdminFilterAction(opciones),
    staleTime: 1000 * 10 * 60,
    placeholderData: keepPreviousData,
  });
};
