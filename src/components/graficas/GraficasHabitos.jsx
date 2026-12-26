import React from "react";
import "./graficas.css";

function GraficasHabitos() {
  // Simulamos 28 días (1 = hábito completado [verde], 0 = no completado [gris])
  const diasSimulados = [
    1,
    1,
    0,
    1,
    1,
    1,
    1,
    1,
    0,
    1,
    1,
    0,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    0,
    1,
    1,
    1,
    1,
    1,
    1,
    1, // La última semana es perfecta
  ];

  return (
    <div className="espacioGraficas">
      <div className="contedorTextAndGraficas">
        <div className="infoEstadisticas">
          <h2>Seguimiento de tus hábitos</h2>
          <p className="textoIntrocutorioDelSeguimiento">
            el uso de mapas de calor y estadísticas es fundamental porque
            transforma el progreso abstracto en una evidencia gráfica innegable,
            donde cada casilla marcada se convierte en un voto concreto a favor
            de la identidad que estás construyendo.
          </p>
        </div>
        <div className="estadisticasHabitosRegulares">
          <div className="contenedor-racha-demo">
            <div className="encabezado-racha">
              <div className="meta-info">
                {/* <h3>
                  🔥 Racha Actual: <span className="numero-fuego">14 días</span>
                </h3> */}
                <p className="sub-habito">
                  Hábito: Meditar 10 minutos por la mañana 🏆
                </p>
              </div>
              {/* <div className="badge-record">Racha Máxima: 🏆 25 días</div> */}
            </div>

            {/* El mapa de calor estilo GitHub */}
            <div className="contenedor-mapa-calor">
              <div class="leyenda-dias">
                <span>D</span>
                <span>L</span>
                <span>M</span>
                <span>M</span>
                <span>J</span>
                <span>V</span>
                <span>S</span>
              </div>

              <div className="grid-github">
                {diasSimulados.map((completado, index) => (
                  <div
                    key={index}
                    className={`nodo-dia ${completado === 1 ? "completado" : "vacio"}`}
                    title={`Día ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <p className="pie-tarjeta">
              Visualiza tu consistencia. Cada cuadrito verde es un voto por tu
              nueva identidad.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GraficasHabitos;
