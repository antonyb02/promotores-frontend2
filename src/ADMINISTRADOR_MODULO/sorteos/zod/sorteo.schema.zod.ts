// zod/sorteo.schema.zod.ts
import { z } from "zod";

const HORA_MILITAR_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

export const DIAS_SEMANA_VALUES = [
  "LUNES",
  "MARTES",
  "MIERCOLES",
  "JUEVES",
  "VIERNES",
  "SABADO",
  "DOMINGO",
] as const;

export type DiaSemana = (typeof DIAS_SEMANA_VALUES)[number];

export const getSorteoSchema = () =>
  z.object({
    nombreSorteo: z
      .string()
      .trim()
      .min(2, "El nombre del sorteo es obligatorio"),
    horaSorteo: z
      .string()
      .trim()
      .regex(
        HORA_MILITAR_REGEX,
        "Ingresa una hora válida en formato 24h (00:00 a 23:59)",
      ),
    diasDisponibles: z
      .array(z.enum(DIAS_SEMANA_VALUES))
      .min(1, "Debes seleccionar al menos un día de la semana"),
  });

export type SorteoSchemaType = z.infer<ReturnType<typeof getSorteoSchema>>;
