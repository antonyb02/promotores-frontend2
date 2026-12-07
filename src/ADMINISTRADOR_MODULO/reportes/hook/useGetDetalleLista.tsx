// hooks/useGetDetalleListasTaquillaAdmin.ts
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  getDetalleListasTaquillaAdminAction,
  type OpcionesDetalleListasAdmin,
} from "../actions/getDetalleListaAction";

export const useGetDetalleListasTaquillaAdmin = (
  opciones: OpcionesDetalleListasAdmin,
  enabled: boolean,
) => {
  return useQuery({
    queryKey: ["detalleListasTaquillaAdmin", opciones],
    queryFn: () => getDetalleListasTaquillaAdminAction(opciones),
    enabled,
    staleTime: 1000 * 60 * 5,
    placeholderData: keepPreviousData,
  });
};
