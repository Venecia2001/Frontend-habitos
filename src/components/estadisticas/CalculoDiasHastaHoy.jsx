import { useEffect, useState } from "react";

// 1. Nombre con el prefijo "use"
export function useCalculoDias(fechaInicialFiltro) {
  const [diferenciaDiasFechaInicial, setDiferenciaDiasFechaInicial] =
    useState(null);
  // 2. Uso de al menos un Hook nativo de React
  useEffect(() => {
    // 1. Condición de guardia: Si no hay fecha seleccionada, detenemos la ejecución
    if (!fechaInicialFiltro) return;

    // 2. Declaramos la fecha actual directamente en la función
    const hoy = new Date();

    // 3. Hacemos el split directamente sobre el estado que estamos vigilando
    const [yearA, monthA, dayA] = fechaInicialFiltro.split("-").map(Number);
    const inicio = new Date(yearA, monthA - 1, dayA);

    // 4. Cálculos matemáticos
    const diferenciaMs = hoy.getTime() - inicio.getTime();
    const diasDiferencia = Math.round(diferenciaMs / (1000 * 60 * 60 * 24));

    console.log("Días transcurridos:", diasDiferencia);

    setDiferenciaDiasFechaInicial(diasDiferencia);
  }, [fechaInicialFiltro]);

  // 3. Retorno de variables o funciones
  return { diferenciaDiasFechaInicial };
}
