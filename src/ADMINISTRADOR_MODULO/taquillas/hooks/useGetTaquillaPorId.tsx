// hooks/useTaquillaById.ts
import { useQuery } from "@tanstack/react-query";
import { getTaquillaPorId } from "../actions/get-taquilla-por-id.action";

export const useTaquillaById = (id?: string) => {
  const isValidNumericId = Boolean(id && /^\d+$/.test(id));

  return useQuery({
    queryKey: ["taquilla", id],
    queryFn: () => getTaquillaPorId(Number(id)),
    enabled: isValidNumericId, // <-- Solo hace la petición si id es un número, nunca si es "new"
    staleTime: 1000 * 60 * 5,
  });
};
