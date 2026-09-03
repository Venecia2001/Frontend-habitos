import React from "react";
import "./estilosFormRegistro.css";
import { useForm } from "react-hook-form";

function FormRegistro() {
  const { handleSubmit, register } = useForm();

  const enviar = async (data) => {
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

      if (!nuevoUsuario.ok) {
        console.log(
          "El servidor rechazó la solicitud (Error " +
            nuevoUsuario.status +
            "):",
          resultado,
        );
        return;
      }

      console.log("Usuario registrado con éxito:", resultado);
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
          <h2>¡Comienza tu cambio ahora!</h2>

          {/* Campo: Nombre */}
          <div className="IconoInput">
            <span className="material-symbols-outlined">person</span>
            <input
              type="text"
              placeholder="Nombre de usuario"
              {...register("name", { required: true })}
            />
          </div>

          {/* Campo: Email */}
          <div className="IconoInput">
            <span className="material-symbols-outlined">mail</span>
            {/* Usar type="email" ayuda a que los teléfonos móviles muestren el arroba (@) en el teclado */}
            <input
              type="email"
              placeholder="Correo electrónico"
              required
              {...register("email")}
            />
          </div>

          {/* Campo: Contraseña */}
          <div className="IconoInput">
            <span className="material-symbols-outlined">lock</span>
            <input
              type="password"
              placeholder="Contraseña"
              {...register("password")}
              required
            />
          </div>

          {/* Campo: Confirmar Contraseña */}
          <div className="IconoInput">
            <span className="material-symbols-outlined">lock_reset</span>
            <input
              type="password"
              placeholder="Confirmar contraseña"
              required
            />
          </div>

          <input type="submit" className="btnEnviar" value="Crear Cuenta" />
        </form>
      </div>
    </div>
  );
}

export default FormRegistro;
