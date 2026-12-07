import { useQuery } from "@tanstack/react-query";
import type { TipoCedula } from "../../../interfaces/vendedores.interface";
import { getVendedorCedulaAction } from "../actions/get-vendedor-by-cedula.action";

export const useGetVendedorPorCedula = (
  cedula: string,
  tipoCedula: TipoCedula,
) => {
  return useQuery({
    queryKey: ["vendedorCedula", cedula, tipoCedula],
    queryFn: () => getVendedorCedulaAction(cedula, tipoCedula),
    staleTime: 1000 * 10 * 60,
    retry: false,
    enabled: cedula.trim().length >= 6,
  });
};
