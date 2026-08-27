import React from "react";
import "./stilosInformativos.css";

function InterfazInformativa() {
  return (
    <div className="contenedorGeneralInfo">
      <h2>Recomendaciones para iniciar un nuevo habito</h2>
      <div className="CirculoDeHabitos">
        <div class="tarjeta fila1-medio">
          <div className="carpeta">
            <span class="numero-retro">01</span>
            <div className="contenido">
              <h1>Hacerlo Obvio</h1>
              <p>(La Señal)</p>
            </div>
          </div>
        </div>

        <div className="tarjeta fila2-principio">
          <div className="carpeta">
            <span class="numero-retro">04</span>
            <div className="contenido">
              <h1>Hacerlo Satisfactorio</h1>
              <p>(La Recompensa)</p>
            </div>
          </div>
        </div>

        <div className="tarjeta fila2-final">
          <div className="carpeta">
            <span class="numero-retro">02</span>
            <div className="contenido">
              <h1>Hacerlo Atractivo </h1>
              <p>(El Anhelo)</p>
            </div>
          </div>
        </div>

        <div className="tarjeta fila3-medio">
          <div className="carpeta">
            <span class="numero-retro">03</span>
            <div className="contenido">
              <h1>Hacerlo Fácil</h1>
              <p> (La Respuesta)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InterfazInformativa;
