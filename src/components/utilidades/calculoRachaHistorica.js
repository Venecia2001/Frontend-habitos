export function calcularEstadisticasHabitoCliente(
  diasSemanaString,
  listaFechasCompletadas,
  fechaInicioHabito,
  totalCompletados,
) {
  const fechasSet = new Set(listaFechasCompletadas);
  const diasComprometidos = (diasSemanaString || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s/g, "")
    .split(",")
    .filter(Boolean);

  const nombresDias = [
    "domingo",
    "lunes",
    "martes",
    "miercoles",
    "jueves",
    "viernes",
    "sabado",
  ];

  const formateadorCaracas = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Caracas",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const formatFechaLocal = (date) => {
    const partes = formateadorCaracas.formatToParts(date);
    const year = partes.find((p) => p.type === "year").value;
    const month = partes.find((p) => p.type === "month").value;
    const day = partes.find((p) => p.type === "day").value;
    return `${year}-${month}-${day}`;
  };

  // Obtener el nombre del día de la semana exactamente en America/Caracas
  const obtenerDiaSemanaCaracas = (date) => {
    const [year, month, day] = formatFechaLocal(date).split("-").map(Number);
    const fechaUTC = new Date(Date.UTC(year, month - 1, day));
    return nombresDias[fechaUTC.getUTCDay()];
  };

  const hoyString = formatFechaLocal(new Date());

  let rachaActual = 0;
  let rachaHistorica = 0;
  let rachaTemp = 0;
  let rachaActualCompletada = false;
  let diasHabilesTranscurridos = 0;

  const fechaCursor = new Date();
  const limiteInferior = new Date(fechaInicioHabito || "2026-01-01");

  while (fechaCursor >= limiteInferior) {
    const isoFecha = formatFechaLocal(fechaCursor);
    const diaNombre = obtenerDiaSemanaCaracas(fechaCursor);

    if (diasComprometidos.includes(diaNombre)) {
      diasHabilesTranscurridos++;

      if (fechasSet.has(isoFecha)) {
        rachaTemp++;
        if (!rachaActualCompletada) rachaActual++;
      } else if (isoFecha !== hoyString) {
        rachaActualCompletada = true;
        rachaTemp = 0;
      }
    }

    if (rachaTemp > rachaHistorica) {
      rachaHistorica = rachaTemp;
    }

    fechaCursor.setDate(fechaCursor.getDate() - 1);
  }

  const completadosNum = Number(totalCompletados) || 0;
  const porcentajeCompletado =
    diasHabilesTranscurridos > 0
      ? Math.round(
          (completadosNum /
            diasHabilesTrascurridos_o_Transcurridos(diasHabilesTranscurridos)) *
            100,
        )
      : 0;

  return {
    rachaActual,
    rachaHistorica,
    diasHabilesTranscurridos,
    porcentajeCompletado,
  };
}

function diasHabilesTrascurridos_o_Transcurridos(valor) {
  return valor;
}

export function obtenerResumenGeneralHabitosCliente(habitosNormalizados = []) {
  if (!Array.isArray(habitosNormalizados) || habitosNormalizados.length === 0) {
    return {
      totalHabitos: 0,
      rachaHistoricaMaxima: 0,
      habitoMayorRacha: null,
      mayorConstancia: null,
      menorConstancia: null,
    };
  }

  let rachaHistoricaMaxima = 0;
  let habitoMayorRacha = null;
  let mayorConstancia = null;
  let menorConstancia = null;

  for (const habito of habitosNormalizados) {
    const nombre = habito.nombre || habito.title || "Hábito sin nombre";

    const estadisticas = calcularEstadisticasHabitoCliente(
      habito.diasSemana,
      habito.fechasCompletadas,
      habito.fechaInicio,
      habito.totalCompletados,
    );

    if (estadisticas.rachaHistorica > rachaHistoricaMaxima) {
      rachaHistoricaMaxima = estadisticas.rachaHistorica;
      habitoMayorRacha = {
        id: habito.id,
        nombre,
        rachaHistorica: estadisticas.rachaHistorica,
      };
    }

    const itemConstancia = {
      id: habito.id,
      nombre,
      porcentaje: estadisticas.porcentajeCompletado,
    };

    if (
      !mayorConstancia ||
      itemConstancia.porcentaje > mayorConstancia.porcentaje
    ) {
      mayorConstancia = itemConstancia;
    }

    if (
      !menorConstancia ||
      itemConstancia.porcentaje < menorConstancia.porcentaje
    ) {
      menorConstancia = itemConstancia;
    }
  }

  return {
    totalHabitos: habitosNormalizados.length,
    rachaHistoricaMaxima,
    habitoMayorRacha,
    mayorConstancia,
    menorConstancia,
  };
}
