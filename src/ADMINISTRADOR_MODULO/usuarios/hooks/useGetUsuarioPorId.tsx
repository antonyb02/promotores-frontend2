// hooks/useUsuarioById.ts
import { useQuery } from "@tanstack/react-query";
import { getUsuarioPorId } from "../actions/get-usuario-por-id.action";

export const useUsuarioById = (id?: string) => {
  const isValidNumericId = Boolean(id && /^\d+$/.test(id));

  return useQuery({
    queryKey: ["usuario", id],
    queryFn: () => getUsuarioPorId(Number(id)!),
    enabled: isValidNumericId, // <-- Solo hace la petición si id es un número, nunca si es "new"
    staleTime: 1000 * 60 * 5,
  });
};
