import React, { useEffect, useRef, useState } from "react";
import "./stileList.css";
import imgDialog from "../../imagenes/hareLoImposible.png";
import { Link } from "react-router-dom";

function ListShow() {
  const [historial, setHistorial] = useState([1, 1, null, 1, 0]);
  const [historialSecond, setHistorialSecond] = useState([1, 1, null, 1, 1]);
  const [btnDialog, setBtnDialog] = useState(false);

  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (btnDialog) {
      if (!dialog.open) dialog.showModal();
      dialog.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      if (dialog.open) dialog.close();
    }
  }, [btnDialog]);

  const habitoRealizado = () => {
    const nuevoHistorial = [...historial.slice(1), 1];
    setHistorial(nuevoHistorial);
    finalizarSimulacion();
    setBtnDialog(true);
  };

  const habitoOmitido = () => {
    const nuevoHistorial = [...historial.slice(1), 0];
    setHistorial(nuevoHistorial);
    finalizarSimulacion();
    setBtnDialog(true);
  };

  const habitoRealizadoSecond = () => {
    const nuevoHistorialSecond = [...historialSecond.slice(1), 1];
    setHistorialSecond(nuevoHistorialSecond);
    finalizarSimulacion();
    setBtnDialog(true);
  };

  const habitoOmitidoSecond = () => {
    const nuevoHistorialSecond = [...historialSecond.slice(1), 0];
    setHistorialSecond(nuevoHistorialSecond);
    finalizarSimulacion();
    setBtnDialog(true);
  };

  const finalizarSimulacion = () => {
    // setBotonesDeshabilitados(true);
    // Aquí disparas tu modal de registro o alerta
    setTimeout(() => {
      console.log("¡Buen trabajo! Regístrate para guardar tus rachas reales.");
    }, 400); // Pequeño delay para que vean la animación primero
  };

  const closeDialog = () => {
    setBtnDialog(false);
  };

  return (
    <div className="listHabitosMuestra">
      <div className="divListHabitosMuestra">
        <h2 className="tituloHabitosPrueba">Habitos registrados</h2>
        <div className="itenHabitosRegistrados">
          <div className="informacionHabitoReg">
            <div className="TituloHabito">
              <h2>Ejercicio</h2>
            </div>
            <div className="Descripcion">
              <p>📝Trabajo full Body</p>
            </div>
            <div className="lugar-dias">
              <span>📅 Lunes - Viernes</span>
              <span>📍 Paseo Ferial</span>
            </div>

            {/* Contenedor del Historial */}
            <p className="titleRacha">Ultimos 5</p>
            {/* Renderizado dinámico de los cuadritos */}
            <div className="cuadros-container">
              {historial.map((estadoDia, index) => (
                <div
                  key={index}
                  className={`cuadrito ${
                    estadoDia === 1
                      ? "verde"
                      : estadoDia === 0
                        ? "rojo"
                        : "gris"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="checkHab">
            {/* <input type="checkbox" /> */}
            <button className="btnCheck" onClick={habitoRealizado}>
              ✓
            </button>
            <button className="btnCancelado" onClick={habitoOmitido}>
              X
            </button>
          </div>
        </div>

        <div className="itenHabitosRegistrados">
          <div className="informacionHabitoReg">
            <div className="TituloHabito">
              <h2>Lectura</h2>
            </div>
            <div className="Descripcion">
              <p>📝Leer 10 paginas</p>
            </div>
            <div className="lugar-dias">
              <span>📅 Lunes - Sabados</span>
              <span>📍 Habitacion</span>
            </div>
            <p className="titleRacha">Ultimos 5</p>
            {/* Renderizado dinámico de los cuadritos */}
            <div className="cuadros-container">
              {historialSecond.map((estadoDia, index) => (
                <div
                  key={index}
                  className={`cuadrito ${
                    estadoDia === 1
                      ? "verde"
                      : estadoDia === 0
                        ? "rojo"
                        : "gris"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="checkHab">
            {/* <input type="checkbox" /> */}
            <button className="btnCheck" onClick={habitoRealizadoSecond}>
              ✓
            </button>
            <button className="btnCancelado" onClick={habitoOmitidoSecond}>
              X
            </button>
          </div>
        </div>
        <dialog ref={dialogRef}>
          <button className="btnCloseDialog" onClick={closeDialog}>
            X
          </button>
          <div className="slide-container bleed-image-layout" id="slide11">
            <div className="content-container">
              <h2>¿Estás listo para el cambio?</h2>
              <p>
                Tu futuro se está escribiendo hoy mismo con las pequeñas
                decisiones que tomas. No dejes tu progreso al azar.
              </p>

              <div className="invitacion-box">
                <p>
                  Regístrate ahora y obtén acceso a nuestro panel de control
                  avanzado para optimizar tu rutina diaria.
                </p>
              </div>

              <div className="button-group">
                <Link to="/registro" className="btn-primary">
                  Empezar Ahora
                </Link>
                <Link to="/nosotros" className="btn-secondary">
                  Saber Más
                </Link>
              </div>
            </div>
            <div className="image-container">
              <img
                className="bleed-image-side"
                src={imgDialog}
                alt="Persona meditando o en su rutina"
              />
            </div>
          </div>
        </dialog>
      </div>
    </div>
  );
}

export default ListShow;
