export { cn } from "cn";

export const validateNoSpaces = (value: string) =>
  !/\s/.test(value) || "La contraseña no puede contener espacios en blanco";
