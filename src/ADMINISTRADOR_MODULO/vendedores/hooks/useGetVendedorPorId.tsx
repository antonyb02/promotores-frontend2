// hooks/useVendedorById.ts
import { useQuery } from "@tanstack/react-query";
import { getVendedorPorId } from "../actions/get-vendedor-por-id.action";
import type { tipoFuente } from "../interfaces/tipoFuente.interface";

export const useVendedorById = (tipo: tipoFuente, id?: string) => {
  const isValidNumericId = Boolean(id && /^\d+$/.test(id));

  return useQuery({
    queryKey: ["vendedor", id, tipo],
    queryFn: () => getVendedorPorId({ id: Number(id), tipo }),
    enabled: isValidNumericId, // <-- Solo hace la petición si id es un número, nunca si es "new"
    staleTime: 1000 * 60 * 5,
  });
};
