import { format, addDays, parseISO, isSameDay } from "date-fns";
// Nota: Puedes usar date-fns o la API nativa de JavaScript (Date)

export function generarDiasMapa(fechaInicioStr, cantidadDias = 28) {
  if (!fechaInicioStr) {
    console.warn("generarDiasMapa recibió una fecha inválida:", fechaInicioStr);
    return []; // Retorna un array vacío para no romper el renderizado
  }

  const dias = [];
  const fechaInicial = new Date(`${fechaInicioStr}T00:00:00`);

  for (let i = 0; i < cantidadDias; i++) {
    const fechaActual = new Date(fechaInicial);
    fechaActual.setDate(fechaInicial.getDate() + i);

    // Formato estándar YYYY-MM-DD para fácil comparación
    const fechaFormateada = fechaActual.toISOString().split("T")[0];

    dias.push({
      fecha: fechaActual,
      fechaStr: fechaFormateada,
      numeroDia: fechaActual.getDate(),
      diaSemana: fechaActual.getDay(), // 0 = Domingo, 1 = Lunes...
    });
  }

  return dias;
}
