import React from "react";
import "./stilosInformativos.css";

function HabitosPiezas() {
  return (
    <div className="contenedorGeneralInfo">
      <h2 className="TituloSeccion2">
        Recomendaciones para iniciar un nuevo hábito
      </h2>
      <div className="gridRompecabezas">
        {/* Pieza 01: Superior Izquierda */}
        <div className="pieza-puzzle pieza-1">
          <div className="centro-blanco">
            <span className="numero-retro">01</span>
            <div className="contenido">
              <h1>Hacerlo Obvio</h1>
              <p>(La Señal)</p>
            </div>
          </div>
        </div>

        {/* Pieza 02: Superior Derecha */}
        <div className="pieza-puzzle pieza-2">
          <span className="numero-retro">02</span>
          <div className="contenido">
            <h1>Hacerlo Atractivo</h1>
            <p>(El Anhelo)</p>
          </div>
        </div>

        {/* Pieza 04: Inferior Izquierda */}
        <div className="pieza-puzzle pieza-4">
          <span className="numero-retro">04</span>
          <div className="contenido">
            <h1>Hacerlo Satisfactorio</h1>
            <p>(La Recompensa)</p>
          </div>
        </div>

        {/* Pieza 03: Inferior Derecha */}
        <div className="pieza-puzzle pieza-3">
          <span className="numero-retro">03</span>
          <div className="contenido">
            <h1>Hacerlo Fácil</h1>
            <p>(La Respuesta)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HabitosPiezas;
