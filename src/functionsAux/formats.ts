export const formatNumber = (numero: number) => {
  const formateado = new Intl.NumberFormat("es-ES", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numero);

  return formateado;
};

export const formatFechaToDDMMAAAA = (fechaISO: Date) => {
  const fecha = fechaISO.toString();
  const [anio, mes, dia] = fecha.split("T")[0].split("-");
  const resultado = `${dia}-${mes}-${anio}`;
  return resultado;
};
