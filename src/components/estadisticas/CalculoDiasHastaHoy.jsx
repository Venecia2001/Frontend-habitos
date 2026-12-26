import { useEffect, useState } from "react";

// 1. Nombre con el prefijo "use"
export function useCalculoDias(fechaInicialFiltro) {
  const [diferenciaDiasFechaInicial, setDiferenciaDiasFechaInicial] =
    useState(null);

  useEffect(() => {
    if (!fechaInicialFiltro) return;

    // 1. Crear la fecha de hoy y normalizarla a medianoche (00:00:00)
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    // 2. Obtener la fecha de inicio y normalizarla a medianoche
    const [yearA, monthA, dayA] = fechaInicialFiltro.split("-").map(Number);
    const inicio = new Date(yearA, monthA - 1, dayA);
    inicio.setHours(0, 0, 0, 0);

    // 3. Calcular la diferencia y sumar 1 para incluir el día actual
    const diferenciaMs = hoy.getTime() - inicio.getTime();
    const diasDiferencia = Math.round(diferenciaMs / (1000 * 60 * 60 * 24)) + 1;

    console.log("Días totales incluyendo hoy:", diasDiferencia);

    setDiferenciaDiasFechaInicial(diasDiferencia);
  }, [fechaInicialFiltro]);

  return { diferenciaDiasFechaInicial };
}
