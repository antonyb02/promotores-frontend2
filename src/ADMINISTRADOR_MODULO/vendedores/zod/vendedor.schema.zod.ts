import { z } from "zod";
import type { TipoCedula } from "../../../interfaces/vendedores.interface";

const TIPOS_CEDULA = ["V", "E"] as const satisfies readonly TipoCedula[];

export const getVendedorSchema = () =>
  z.object({
    nombre: z.string().trim().min(2, "El nombre es obligatorio"),
    tipoCedula: z.enum(TIPOS_CEDULA, {
      error: "Selecciona un tipo de cédula válido (V o E)",
    }),
    cedula: z
      .string()
      .trim()
      .min(6, "La cédula debe tener al menos 6 dígitos")
      .max(12, "La cédula no puede exceder 12 dígitos")
      .regex(/^\d+$/, "La cédula solo debe contener números"),
    telefono: z
      .string()
      .trim()
      .min(6, "El telefono debe tener al menos 6 dígitos")
      .max(16, "El telefono no puede exceder 12 dígitos")
      .regex(/^\d+$/, "El telefono solo debe contener números"),
  });

export type VendedorSchemaType = z.infer<ReturnType<typeof getVendedorSchema>>;
