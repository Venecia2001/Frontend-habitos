import React from "react";
import "./stylesSugerencias.css";
import proyeccionHabito from "../../imagenes/itemImg-removebg-preview.png";
import listCheckbox from "../../imagenes/ejeplos-removebg-preview.png";
import bookandhammer from "../../imagenes/basesLegales-removebg-preview.png";
import iconons from "../../imagenes/Scre-removebg-preview.png";
import flexibilidadImg from "../../imagenes/imagenFlexibilidad.png";

function TarjetasSugerencias() {
  return (
    <div className="seccionProsDeLaPagina">
      <div className="divContenedorTarjetas">
        <h2 className="tituloCentradoColumn1">
          Herramientas pensadas para tu constancia
        </h2>

        <div className="tarjetaDePros fila2Columna1">
          <div className="imgDeRecomendacion">
            <img src={listCheckbox} alt="esto es una imagen" />
          </div>
          <div className="textDeResolucion">
            <h2>Simplicidad</h2>
            <p>
              Registra tus habitos en un solo click,sin formularios largos y con
              la menor resistencia posible
            </p>
          </div>
        </div>

        <div className="tarjetaDePros fila2Columna2">
          <div className="imgDeRecomendacion">
            <img src={proyeccionHabito} alt="esto es una imagen" />
          </div>
          <div className="textDeResolucion">
            <h2>Visualizacion del progreso</h2>
            <p>Graficos limpios y rachas(streaks)</p>
          </div>
        </div>

        <div className="tarjetaDePros fila3Columna1">
          <div className="imgDeRecomendacion">
            <img src={iconons} alt="esto es una imagen" />
          </div>
          <div className="textDeResolucion">
            <h2>Recordatorios Inteligentes</h2>
            <p>
              alertas y notificaciones personalizadas para que nunca olvides tu
              habito
            </p>
          </div>
        </div>

        <div className="tarjetaDePros fila3Columna2">
          <div className="imgDeRecomendacion">
            <img src={flexibilidadImg} alt="esto es una imagen" width={120} />
          </div>
          <div className="textDeResolucion">
            <h2>Flexibilidad Total</h2>
            <p>
              En la creacion y manejo de tiempos y secuencias que se adapten a
              tus necesidades
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TarjetasSugerencias;
