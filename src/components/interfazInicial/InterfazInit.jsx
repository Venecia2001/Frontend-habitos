import React from "react";
import "./stylesInterfazInit.css";
import { Link } from "react-router-dom";

function InterfazInit() {
  return (
    <div className="contentCompleto">
      <div className="contentCentrado">
        <div className="contentImg">
          {/* <img src="" alt="aqui imagen" /> */}
        </div>
        <div className="contenMensajeInicial">
          <div className="DivMensaje">
            <h1>Habitos Atomicos</h1>
            <p>
              El exito es producto de nuestros habitos cotidianos, no de
              transformaciones drasticas que hacemos una vez en la vida.
            </p>
            <Link to={"/registro"}>
              <button className="BtnRegistro">Registrarte</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InterfazInit;
