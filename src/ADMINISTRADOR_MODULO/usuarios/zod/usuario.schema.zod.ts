import { z } from "zod";

export const getUsuarioSchema = (isEditing: boolean) =>
  z.object({
    usuario: z
      .string()
      .trim()
      .min(3, "El usuario debe tener al menos 3 caracteres")
      .max(30, "Máximo 30 caracteres"),
    nombre: z.string().trim().min(2, "El nombre es obligatorio"),
    apellido: z.string().trim().min(2, "El apellido es obligatorio"),
    correo: z.string().trim().email("Ingresa un correo electrónico válido"),
    rol: z.string().min(1, "Debes seleccionar un rol"),
    permisos: z.array(z.string()),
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

export type UsuarioSchemaType = z.infer<ReturnType<typeof getUsuarioSchema>>;
