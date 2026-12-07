// zod/lista.schema.zod.ts
import { z } from "zod";
import type {
  LetrasListas,
  Monedas,
} from "../../../interfaces/generales.interface";

const LETRAS_LISTA = ["A", "B", "C"] as const satisfies readonly LetrasListas[];
const MONEDAS_LISTA = [
  "BS",
  "USD",
  "BRL",
  "COP",
  "EUR",
] as const satisfies readonly Monedas[];

export const getListaSchema = () =>
  z.object({
    titulo: z.string().trim().min(2, "El título de la lista es obligatorio"),
    moneda: z.enum(MONEDAS_LISTA, {
      error: "Selecciona una moneda válida",
    }),
    numero: z
      .string()
      .trim()
      .regex(/^\d{3}$/, "El número debe tener exactamente 3 cifras (ej. 007)"),
    letra: z.enum(LETRAS_LISTA, {
      error: "Selecciona una letra (A, B o C)",
    }),
    monto: z
      .number({ error: "Ingresa un monto válido" })
      .positive("El monto debe ser mayor a 0"),
    sorteoId: z
      .number({ error: "Debes seleccionar un sorteo" })
      .int()
      .positive("Debes seleccionar un sorteo disponible"),
    vendedorId: z
      .number({ error: "Debes ingresar un vendedor activo" })
      .int()
      .positive("Ingresa una cédula de un vendedor válido y activo"),
    imagen: z
      .instanceof(File, { message: "La imagen de la lista es obligatoria" })
      .refine(
        (file) => ["image/png", "image/jpeg", "image/jpg"].includes(file.type),
        "Solo se permiten imágenes PNG o JPG",
      ),
  });

export type ListaSchemaType = z.infer<ReturnType<typeof getListaSchema>>;
