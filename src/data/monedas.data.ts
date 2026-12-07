// data/monedas.data.ts

import type { Monedas } from "../interfaces/generales.interface";

export interface ConfigMoneda {
  value: Monedas;
  label: string;
  simbolo: string;
}

export const MONEDAS_CONFIG: ConfigMoneda[] = [
  { value: "BS", label: "Bolívares", simbolo: "Bs." },
  { value: "USD", label: "Dólares", simbolo: "$" },
  { value: "COP", label: "Pesos Col.", simbolo: "COP" },
  { value: "BRL", label: "Reales", simbolo: "R$" },
  { value: "EUR", label: "Euros", simbolo: "€" },
];

export const getSimboloMoneda = (moneda: string): string => {
  return MONEDAS_CONFIG.find((m) => m.value === moneda)?.simbolo ?? moneda;
};
