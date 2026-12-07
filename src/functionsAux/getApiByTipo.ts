import type { tipoFuente } from "../ADMINISTRADOR_MODULO/vendedores/interfaces/tipoFuente.interface";
import { ServidorApi, TaquillaApi } from "../api/ServerApi";

export const getApiByTipo = (tipo: tipoFuente) =>
  tipo === "ADMIN" ? ServidorApi : TaquillaApi;
