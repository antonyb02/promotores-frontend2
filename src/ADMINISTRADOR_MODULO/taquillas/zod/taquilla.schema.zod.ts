import { z } from "zod";

export const getTaquillaSchema = (isEditing: boolean) =>
  z.object({
    usuario: z
      .string()
      .trim()
      .min(3, "El Usuario debe tener al menos 3 caracteres")
      .max(30, "Máximo 30 caracteres"),
    nombreTaquilla: z
      .string()
      .trim()
      .min(2, "El nombre de la taquilla es obligatorio"),
    password: isEditing
      ? z
          .string()
          .refine(
            (val) => val === "" || val.length >= 6,
            "Si cambias la contraseña, debe tener al menos 6 caracteres",
          )
          .optional()
      : z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
  });

export type TaquillaSchemaType = z.infer<ReturnType<typeof getTaquillaSchema>>;
