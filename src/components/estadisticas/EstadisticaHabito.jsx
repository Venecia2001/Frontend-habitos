import React, { useEffect, useState } from "react";
import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import "./estadisticas.css";
import { generarDiasMapa } from "./gestionarDias.js";
import { useCalculoDias } from "../estadisticas/CalculoDiasHastaHoy.jsx";
import { set } from "date-fns";

function EstadisticaHabito({ user }) {
  const [habitoEstadisticas, setHabitoEstadisticas] = useState(null);
  const [habitoPorcentaje, setHabitoPorcentaje] = useState(null);
  const [fechaInicialFiltro, setFechaInicialFiltro] = useState(null);

  const { diferenciaDiasFechaInicial } = useCalculoDias(fechaInicialFiltro);
  const fechaFormateada = habitoEstadisticas?.fecha_inicio?.split("T")[0]; // "2026-07-13"
  const { idHabito } = useParams();

  useEffect(() => {
    if (fechaFormateada) {
      setFechaInicialFiltro(fechaFormateada);
    }
  }, [fechaFormateada]);

  const diasDinamicosCreateMapa = () => {
    const today = new Date();
    const cutoffDate = new Date(today.setDate(today.getDate() - 90));

    // 2. Ahora que 'cutoffDate' es un objeto Date, convertimos a ISO string y hacemos el split
    const fechaUltimosTrimestre = cutoffDate.toISOString().split("T")[0];

    console.log(
      "esto va a crear un mata de los ultimos 90 dias y la fecha por defecto",
      fechaUltimosTrimestre,
      fechaFormateada,
    );
    if (fechaFormateada > fechaUltimosTrimestre) {
      alert("la fecha no esta en el rango suficiente para mostrar datos");
    } else {
      setFechaInicialFiltro(fechaUltimosTrimestre);
    }
  };

  const diasDinamicoAnioActual = () => {
    const today = new Date();

    // Crear fecha del 1 de enero usando el año actual
    const inicioAnio = new Date(today.getFullYear(), 0, 1);

    // Convertir al formato YYYY-MM-DD
    const fechaInicioAnio = inicioAnio.toISOString().split("T")[0];

    if (fechaFormateada > fechaInicioAnio) {
      alert("la fecha no esta en el rango suficiente para mostrar datos");
    } else {
      setFechaInicialFiltro(fechaInicioAnio);
    }
  };

  const diasHistorialCompleto = () => {
    setFechaInicialFiltro(fechaFormateada);
  };

  // Diccionario de equivalencias
  const DIAS_A_NUMERO = {
    domingo: 0,
    lunes: 1,
    martes: 2,
    miercoles: 3,
    miércoles: 3,
    jueves: 4,
    viernes: 5,
    sabado: 6,
    sábado: 6,
  };

  const diasCompromisoHabito = habitoEstadisticas?.dias_semana || "";
  // 1. Fecha de hoy (Date completo)
  const fechaHoyRaw = new Date();
  const fechaInicioStr = "2026-07-26";

  // Normalizamos HOB (Hoy) a medianoche local extraendo solo año, mes y día
  const hoy = new Date(
    fechaHoyRaw.getFullYear(),
    fechaHoyRaw.getMonth(),
    fechaHoyRaw.getDate(),
  );

  const diasNumeros = diasCompromisoHabito
    .split(",")
    .map((dia) => DIAS_A_NUMERO[dia.toLowerCase().trim()])
    .filter((num) => num !== undefined);

  console.log("el numero del dia comprometido es", diasNumeros);

  // Usa fechaFormateada aquí
  const [year, month, day] = fechaInicialFiltro
    ? fechaInicialFiltro.split("-").map(Number)
    : [];
  // Restamos 1 al mes como corresponde
  const fechaObj = new Date(year, month - 1, day);

  const esFechaValida = !isNaN(fechaObj.getTime());

  // Si la fecha no es válida aún (datos cargando), usar 0 como fallback
  const codigoDiaFechaInicial = esFechaValida ? fechaObj.getDay() : 0;

  // Ahora es 100% seguro hacer el fill
  const paddingInicial = Array(codigoDiaFechaInicial).fill(null);

  const dias = generarDiasMapa(fechaInicialFiltro, diferenciaDiasFechaInicial);

  // console.log("esta el array", dias);

  const completadasSet = new Set(
    habitoPorcentaje?.fechas_completado
      ? habitoPorcentaje?.fechas_completado?.split(",")
      : [],
  );

  const diasConEstado = dias.map((dia) => {
    const estaCompletado = completadasSet.has(dia.fechaStr);

    return {
      ...dia,
      completado: estaCompletado ? 1 : 0,
    };
  });

  const diasConEstadoDefinitivoEsteSi = [...paddingInicial, ...diasConEstado];

  console.log(diasConEstadoDefinitivoEsteSi);

  // Agrupar días en bloques de 7 (semanas)
  const semanas = useMemo(() => {
    const resultado = [];
    for (let i = 0; i < diasConEstadoDefinitivoEsteSi.length; i += 7) {
      resultado.push(diasConEstadoDefinitivoEsteSi.slice(i, i + 7));
    }
    return resultado;
  }, [diasConEstadoDefinitivoEsteSi]);

  // Identificar en qué semana empieza cada mes
  const mesesHeader = useMemo(() => {
    const nombresMeses = [
      "Ene",
      "Feb",
      "Mar",
      "Abr",
      "May",
      "Jun",
      "Jul",
      "Ago",
      "Sep",
      "Oct",
      "Nov",
      "Dic",
    ];
    let mesActual = null;

    return semanas.map((semana) => {
      // Buscar el primer día válido de la semana para saber el mes
      const primerDiaValido = semana.find((d) => d !== null);
      if (!primerDiaValido) return null;

      // Asumiendo que dia.fechaStr tiene formato 'YYYY-MM-DD' o puedes instanciar Date
      const fecha = new Date(primerDiaValido.fechaStr);
      const numMes = fecha.getMonth();

      // Si el mes cambió respecto a la semana anterior, mostramos el nombre
      if (numMes !== mesActual) {
        mesActual = numMes;
        return nombresMeses[numMes];
      }
      return null; // Mismo mes, no repetimos la etiqueta
    });
  }, [semanas]);

  console.log("este me devuelve los meses", mesesHeader);

  useEffect(() => {
    async function getHabitoSeleccionado() {
      try {
        const response = await fetch(
          `http://localhost:1234/habitos/uuidHabito/${idHabito}`,
        );
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);

        const result = await response.json();
        if (result) setHabitoEstadisticas(result);
        console.log("Este es el habito", result);
      } catch (error) {
        console.error("Error en getHabitoSeleccionado:", error);
      }
    }

    async function getPorcentajeCompletado() {
      try {
        const response = await fetch(
          `http://localhost:1234/habitos/calculoRacha/${idHabito}`,
        );
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);

        const result = await response.json();
        if (result) setHabitoPorcentaje(result);
        console.log("Estos son los porcentajes:", result);
      } catch (error) {
        console.error("Error en getPorcentajeCompletado:", error);
      }
    }

    if (idHabito) {
      getHabitoSeleccionado();
      getPorcentajeCompletado();
    }
  }, [idHabito]);

  console.log(idHabito);

  return (
    <div className="espacioParaEstadisticas">
      {/* <h2>Habito Estadisticamente creado de {user.name}</h2> */}
      <div className="divCentradoWithInfo">
        <div className="DatosDelHabito">
          <h3 className="TitulosSecciones">Datos Habitos</h3>

          {habitoEstadisticas && (
            <div>
              <p>
                {" "}
                <span> Titulo: </span>
                {habitoEstadisticas.title}
              </p>

              <p>
                <span>Lugar:</span> {habitoEstadisticas.lugar}
              </p>

              <p>
                <span>Inicio del Habito:</span> {fechaFormateada}
              </p>

              <span>Dias Comprometidos</span>
              <ul className="diasSemanaComprometidos">
                {habitoEstadisticas.dias_semana.split(",").map((dia, index) => (
                  <li key={index}>{dia.trim()}</li>
                ))}
              </ul>

              <p>
                <span>Meta: </span>
                {habitoEstadisticas.meta_objetivo}{" "}
                {habitoEstadisticas.unidad_medida}
              </p>
              {habitoEstadisticas && (
                <p>
                  <span>Nota: </span>
                  {habitoEstadisticas.nota}
                </p>
              )}
              {/* <p>Id: {habitoEstadisticas.id}</p> */}
            </div>
          )}
        </div>
        <div className="DatosSobreRachas">
          {habitoPorcentaje && (
            <div className="datosCuantificables">
              <h3 className="TitulosSecciones">Porcentaje de completado</h3>
              <div className="divSegmentoDiasAndTotalCompletados">
                <div className="tarjeticaPorcentaje">
                  <div className="circuloNumeroRepresentativo">
                    <p className="cicleNumber">
                      {habitoPorcentaje?.dias_habiles_trascurridos}
                    </p>
                  </div>
                  <p className="parrafoInfo">Dias Habiles Trascurridos</p>
                </div>

                <div className="tarjeticaPorcentaje">
                  <div className="circuloNumeroRepresentativo">
                    <p className="cicleNumber">
                      {habitoPorcentaje?.total_completados}
                    </p>
                  </div>
                  <div className="FooterTarjeta">
                    <p className="parrafoInfo">Dias Completados</p>
                  </div>
                </div>
              </div>

              <div className="tarjeticaPorcentajeAcumulado">
                <div className="porcentajeTitle">
                  <p>Porcentaje de Completado</p>
                </div>
                <div className="porcentajeNumber">
                  <p>{habitoPorcentaje?.porcentaje_completado} %</p>
                </div>
              </div>
            </div>
          )}

          <div className="rachas">
            <h3 className="TitulosSecciones">Racha mas larga</h3>

            <div className="divSegmentoRachaActualAndHistorica">
              <div className="tarjeticaPorcentaje">
                <div className="circuloNumeroRepresentativo">
                  <p className="cicleNumber">
                    {habitoPorcentaje?.racha_actual}
                  </p>
                </div>
                <div className="FooterTarjeta">
                  <p className="parrafoInfo">Racha Actual</p>
                </div>
              </div>

              <div className="tarjeticaPorcentaje">
                <div className="circuloNumeroRepresentativo">
                  <p className="cicleNumber">
                    {habitoPorcentaje?.racha_historica}
                  </p>
                </div>
                <div className="FooterTarjeta">
                  <p className="parrafoInfo">Racha mas Larga</p>
                </div>
              </div>
            </div>

            {habitoEstadisticas?.es_cuantificable === 1 && (
              <div className="tarjeticaPorcentajeAcumulado">
                <div className="porcentajeTitle">
                  <p>Total Progreso Acumulado:</p>
                </div>
                <div className="porcentajeNumber">
                  <p>{habitoPorcentaje?.total_progreso_acumulado}</p>
                  <p>
                    {habitoEstadisticas?.unidad_medida?.toLowerCase() ===
                    "repeticiones"
                      ? "reps."
                      : habitoEstadisticas?.unidad_medida}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="mapaDeCalor">
          <div className="contenedorBotonesFiltros">
            <h3 className="TitleMapa">Historial de Progreso</h3>
            <div className="botonesFiltro">
              <button onClick={diasDinamicosCreateMapa}>
                Último Trimestre
              </button>
              <button onClick={diasDinamicoAnioActual}>Año Actual</button>
              <button onClick={diasHistorialCompleto}>Desde el inicio</button>
            </div>
          </div>

          <div className="contenedor-mapa-calor">
            {/* Fila superior para Meses */}
            <div className="header-meses">
              <div className="espaciador-leyenda" />
              <div className="grid-meses">
                {mesesHeader.map((nombreMes, index) => (
                  <span key={`mes-${index}`} className="etiqueta-mes">
                    {nombreMes || ""}
                  </span>
                ))}
              </div>
            </div>

            <div className="cuerpo-mapa">
              {/* Leyenda vertical de Días */}
              <div className="leyenda-dias">
                <span>D</span>
                <span>L</span>
                <span>M</span>
                <span>M</span>
                <span>J</span>
                <span>V</span>
                <span>S</span>
              </div>

              {/* Rejilla plana (El CSS grid-auto-flow: column se encarga de acomodarlos en 7 filas) */}
              <div className="grid-github">
                {diasConEstadoDefinitivoEsteSi.map((dia, index) => {
                  if (dia === null) {
                    return (
                      <div
                        key={`relleno-${index}`}
                        className="celda-relleno"
                        aria-hidden="true"
                      />
                    );
                  }

                  return (
                    <div
                      key={dia?.fechaStr}
                      className={`nodo-dia ${
                        dia?.completado === 1 ? "completado" : "vacio"
                      } ${diasNumeros?.includes(dia?.diaSemana) ? "comprometido" : "diaLibre"}`}
                      title={`Día ${dia?.fechaStr}`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EstadisticaHabito;
