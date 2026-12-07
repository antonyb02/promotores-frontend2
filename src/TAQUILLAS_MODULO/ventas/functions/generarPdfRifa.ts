// functionsAux/generarComprobanteListaPdf.ts
import { jsPDF } from "jspdf";

const SIGNOS_ZODIACO = [
  "ARIES",
  "ESCORPIO",
  "PISCIS",
  "TAURO",
  "GEMINIS",
  "CANCER",
  "LEO",
  "VIRGO",
  "LIBRA",
  "SAGITARIO",
  "CAPRICORNIO",
  "ACUARIO",
] as const;

export interface DatosComprobanteLista {
  idLista?: number | string; // <-- Nuevo campo para el ID de la lista
  titulo: string;
  numero: string;
  sorteoNombre: string;
  sorteoHora: string;
  createdAt?: string;
  monto: number;
  moneda: string;
  vendedorNombre: string;
  vendedorTelefono?: string;
  imagenFile?: File | null;
}

const fileToDataUrl = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

const getImageDimensions = (
  dataUrl: string,
): Promise<{ width: number; height: number }> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.width, height: img.height });
    img.src = dataUrl;
  });
};

// Convierte "22:10" a "10:10 PM" (si ya trae AM/PM lo deja igual)
const formatearHora12h = (hora: string): string => {
  if (!hora) return "";
  if (/AM|PM/i.test(hora)) return hora.toUpperCase();
  const [hhStr, mmStr] = hora.split(":");
  const hh = Number(hhStr);
  if (Number.isNaN(hh)) return hora;
  const sufijo = hh >= 12 ? "PM" : "AM";
  const hora12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${hora12}:${mmStr ?? "00"} ${sufijo}`;
};

// Extrae día, mes y año en formato DD / MM / AAAA desde createdAt
const extraerPartesFecha = (fechaIso?: string) => {
  const fecha = fechaIso ? new Date(fechaIso) : new Date();
  const esValida = !Number.isNaN(fecha.getTime());
  const d = esValida ? fecha : new Date();

  const dia = String(d.getDate()).padStart(2, "0");
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const anio = String(d.getFullYear());
  return { dia, mes, anio };
};

export const generarComprobanteListaPdf = async (
  datos: DatosComprobanteLista,
) => {
  // Hoja Carta Horizontal: 279.4mm de ancho x 215.9mm de alto
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "letter",
  });

  // Pre-cargamos la imagen una sola vez para dibujarla en las 12 etiquetas
  let imgDataUrl: string | null = null;
  let imgFormato: "PNG" | "JPEG" = "JPEG";
  let imgRatio = 1;

  if (datos.imagenFile) {
    try {
      imgDataUrl = await fileToDataUrl(datos.imagenFile);
      imgFormato = datos.imagenFile.type === "image/png" ? "PNG" : "JPEG";
      const dims = await getImageDimensions(imgDataUrl);
      imgRatio = dims.width / (dims.height || 1);
    } catch {
      imgDataUrl = null;
    }
  }

  // Configuración de la cuadrícula: 3 columnas x 4 filas = 12 etiquetas
  const cols = 3;
  const rows = 4;
  const pageW = 279.4;
  const pageH = 215.9;
  const marginX = 7;
  const marginY = 7;
  const gapX = 3.5;
  const gapY = 3.5;

  const cardW = (pageW - marginX * 2 - gapX * (cols - 1)) / cols; // ~86.1mm
  const cardH = (pageH - marginY * 2 - gapY * (rows - 1)) / rows; // ~47.8mm

  const { dia, mes, anio } = extraerPartesFecha(datos.createdAt);
  const numeroFormateado = datos.numero.padStart(3, "0");
  const sorteoTexto =
    `${datos.sorteoNombre} A ${formatearHora12h(datos.sorteoHora)}`.toUpperCase();
  const simboloMoneda = datos.moneda === "USD" ? "$" : "Bs.";
  const valorTexto = `${datos.monto}${simboloMoneda}`;
  const responsableTexto = datos.vendedorNombre.toUpperCase();
  const telefonoTexto = datos.vendedorTelefono || "N/A";

  SIGNOS_ZODIACO.forEach((signo, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);

    const x = marginX + col * (cardW + gapX);
    const y = marginY + row * (cardH + gapY);

    // 1. Borde exterior de la etiqueta + fondo gris muy suave
    doc.setFillColor(246, 246, 246);
    doc.setDrawColor(60, 60, 60);
    doc.setLineWidth(0.35);
    doc.rect(x, y, cardW, cardH, "FD");

    // 2. Caja superior del Título
    const headerH = 6.5;
    doc.setFillColor(238, 238, 238);
    doc.rect(x, y, cardW, headerH, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    doc.setTextColor(25, 25, 25);
    doc.text(datos.titulo.toUpperCase(), x + cardW / 2, y + 4.5, {
      align: "center",
      maxWidth: cardW - 3,
    });

    // 3. Fila: N° Y SIGNO: [ 528 ] ARIES
    let cursorY = y + headerH + 5.2;
    const leftPad = x + 2.5;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.text("N° Y SIGNO:", leftPad, cursorY);

    // Cajita blanca con el número
    const boxNumX = leftPad + 18;
    const boxNumW = 13;
    const boxNumH = 4.8;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(110, 110, 110);
    doc.setLineWidth(0.25);
    doc.rect(boxNumX, cursorY - 3.6, boxNumW, boxNumH, "FD");

    doc.setFontSize(8.5);
    doc.text(numeroFormateado, boxNumX + boxNumW / 2, cursorY - 0.2, {
      align: "center",
    });

    // Nombre del Signo al lado de la cajita
    doc.setFontSize(8.5);
    doc.text(signo, boxNumX + boxNumW + 2, cursorY);

    if (datos.idLista !== undefined && datos.idLista !== null) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.text(`ID: #${datos.idLista}`, x + cardW - 2.5, cursorY, {
        align: "right",
      });
    }

    // 4. Fila: SORTEO
    cursorY += 5.2;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.text("SORTEO:", leftPad, cursorY);
    doc.setFont("helvetica", "normal");
    doc.text(sorteoTexto, leftPad + 12.5, cursorY, { maxWidth: 46 });

    // 5. Fila: FECHA: 29 / 11 / 2025
    cursorY += 4.8;
    doc.setFont("helvetica", "bold");
    doc.text("FECHA:", leftPad, cursorY);
    doc.setFont("helvetica", "normal");
    doc.text(`${dia}  /  ${mes}  /  ${anio}`, leftPad + 11.5, cursorY);
    // Líneas subrayadas debajo de día, mes y año
    doc.setDrawColor(90, 90, 90);
    doc.line(leftPad + 11, cursorY + 0.6, leftPad + 16.5, cursorY + 0.6);
    doc.line(leftPad + 19.5, cursorY + 0.6, leftPad + 25, cursorY + 0.6);
    doc.line(leftPad + 28, cursorY + 0.6, leftPad + 36.5, cursorY + 0.6);

    // 6. Fila: VALOR
    cursorY += 4.8;
    doc.setFont("helvetica", "bold");
    doc.text("VALOR:", leftPad, cursorY);
    doc.setFont("helvetica", "normal");
    doc.text(valorTexto, leftPad + 11, cursorY);

    // 7. Fila: RESPONSABLE
    cursorY += 4.8;
    doc.setFont("helvetica", "bold");
    doc.text("RESPONSABLE:", leftPad, cursorY);
    doc.setFont("helvetica", "normal");
    doc.text(responsableTexto, leftPad + 20.5, cursorY, { maxWidth: 38 });

    // 8. Fila: TELÉFONO
    cursorY += 4.8;
    doc.setFont("helvetica", "bold");
    doc.text("TELÉFONO:", leftPad, cursorY);
    doc.setFont("helvetica", "normal");
    doc.text(telefonoTexto, leftPad + 15.5, cursorY);

    // 9. Fila: CADUCIDAD: 5 DÍAS
    cursorY += 4.8;
    doc.setFont("helvetica", "bold");
    doc.text("CADUCIDAD:", leftPad, cursorY);
    doc.setFont("helvetica", "normal");
    doc.text("5 DÍAS", leftPad + 17.5, cursorY);

    // 10. Imagen en la esquina inferior derecha de la etiqueta
    if (imgDataUrl) {
      const maxImgW = 24;
      const maxImgH = 22;
      let drawW = maxImgW;
      let drawH = drawW / imgRatio;

      if (drawH > maxImgH) {
        drawH = maxImgH;
        drawW = drawH * imgRatio;
      }

      const imgX = x + cardW - drawW - 2;
      const imgY = y + cardH - drawH - 2;
      doc.addImage(imgDataUrl, imgFormato, imgX, imgY, drawW, drawH);
    }
  });

  // Abre en una nueva pestaña listo para imprimir (o usa doc.save(...) si prefieres descarga directa)
  window.open(doc.output("bloburl"), "_blank");
};
