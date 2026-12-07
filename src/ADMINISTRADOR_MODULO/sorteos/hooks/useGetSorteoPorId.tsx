// hooks/useSorteoById.ts
import { useQuery } from "@tanstack/react-query";
import { getSorteoPorId } from "../actions/get-sorteo-por-id.action";

export const useSorteoById = (id?: string) => {
  const isValidNumericId = Boolean(id && /^\d+$/.test(id));

  return useQuery({
    queryKey: ["sorteo", id],
    queryFn: () => getSorteoPorId(Number(id)),
    enabled: isValidNumericId, // <-- Solo hace la petición si id es un número, nunca si es "new"
    staleTime: 1000 * 60 * 5,
  });
};
