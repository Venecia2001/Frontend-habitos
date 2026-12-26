import React, { useState } from "react";
import "./estilosFormRegistro.css";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

function FormRegistro() {
  const { handleSubmit, register } = useForm();
  const [mensajeRegistro, setMensajeRegistro] = useState("");

  const enviar = async (data) => {
    console.log("esto es lo que envio al servidor ", data);
    try {
      const nuevoUsuario = await fetch(
        "http://localhost:1234/usuarios/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      const resultado = await nuevoUsuario.json();
      if (nuevoUsuario.ok) setMensajeRegistro("Usuario registrado con éxito");

      if (!nuevoUsuario.ok) {
        console.log(
          "El servidor rechazó la solicitud (Error " +
            nuevoUsuario.status +
            "):",
          resultado,
        );
        return;
      }
    } catch (error) {
      // Captura errores de red (por ejemplo, si el servidor está apagado)
      console.error("Error de red o conexión:", error);
    }
  };

  return (
    <div className="contenedoRegistro">
      <div className="FormRegistro">
        <form action="" onSubmit={handleSubmit(enviar)}>
          <h2 className="tituloRegistro">Registrate </h2>
          <h2 className="tituloSegundarioForm">¡Comienza tu cambio ahora!</h2>

          {/* Campo: Nombre */}
          <div className="IconoInput">
            <div className="cajaReferenialInput">
              <label htmlFor="name">Nombre de usuario:</label>
              <span className="material-symbols-outlined">person</span>
            </div>

            <input
              type="text"
              placeholder="Nombre de usuario"
              {...register("name", { required: true })}
            />
          </div>

          {/* Campo: Email */}
          <div className="IconoInput">
            <div className="cajaReferenialInput">
              <label htmlFor="email">Email:</label>
              <span className="material-symbols-outlined">mail</span>
            </div>

            {/* Usar type="email" ayuda a que los teléfonos móviles muestren el arroba (@) en el teclado */}
            <input
              type="email"
              placeholder="tu.correo@ejemplo.com"
              required
              {...register("email")}
            />
          </div>

          {/* Campo: Contraseña */}
          <div className="IconoInput">
            <div className="cajaReferenialInput">
              <label htmlFor="password">Contraseña:</label>
              <span className="material-symbols-outlined">lock</span>
            </div>
            <input
              type="password"
              placeholder="Contraseña"
              {...register("password")}
              required
            />
          </div>

          {/* Campo: Confirmar Contraseña */}
          <div className="IconoInput">
            <div className="cajaReferenialInput">
              <label htmlFor="confirmPassword">Confirmar Contraseña:</label>
              <span className="material-symbols-outlined">lock_reset</span>
            </div>

            <input
              type="password"
              placeholder="Confirmar contraseña"
              required
            />
          </div>

          <input type="submit" className="btnEnviar" value="Crear Cuenta" />
          {mensajeRegistro.trim() !== "" && (
            <>
              <p className="mensajeRespuestaRegistro">{mensajeRegistro} </p>
              <Link rel="stylesheet" className="linkInicioSesion" to="/login">
                Inicia Sesion Ahora!
              </Link>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

export default FormRegistro;
