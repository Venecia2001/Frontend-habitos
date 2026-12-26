import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import "./login.css";

function FormLogin({ setUser }) {
  const [errorServidor, setErrorServidor] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  const navigate = useNavigate(); // 2. 🚨 DECLARACIÓN FALTANTE

  // Inicializamos react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Esta función se ejecuta solo si las validaciones de react-hook-form pasan
  const onSubmit = async (data) => {
    setErrorServidor("");
    setMensajeExito("");

    try {
      const respuesta = await fetch("http://localhost:1234/usuarios/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        credentials: "include",
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        setErrorServidor(resultado.mensaje || "Credenciales incorrectas");
        return;
      }

      const estadosBloqueados = ["inactivo", "suspendido", "baneado"];

      if (estadosBloqueados.includes(resultado.usuario.estatus)) {
        setErrorServidor("El usuario tiene acceso limitado por el momento.");
        return;
      }

      setMensajeExito("¡Inicio de sesión correcto!");
      console.log("Información del usuario/Token:", resultado);

      const usuarioData = resultado.usuario;
      setUser(usuarioData); // Guarda el usuario en el estado global de App.jsx

      // 🚨 REDIRECCIÓN INTELIGENTE SEGÚN EL ROL:
      if (usuarioData.rol === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/protected"); // El panel del usuario estándar
      }
    } catch (err) {
      setErrorServidor("No se pudo conectar con el servidor.");
      console.error("Error en el login frontend:", err);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="tituloPrincipalFromInicoSesion">Iniciar Sesión</h2>
        <h3>¡La constancia hace la diferencia!</h3>

        {errorServidor && (
          <p className="error-msg global-error">{errorServidor}</p>
        )}
        {mensajeExito && <p className="success-msg">{mensajeExito}</p>}

        {/* Pasamos el handleSubmit de react-hook-form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Grupo de Email */}
          <div className="form-group">
            <div className="indetificacionImput">
              <span className="material-symbols-outlined icono">person</span>
              <label htmlFor="email">Correo Electrónico</label>
            </div>

            <input
              type="email"
              id="email"
              placeholder="ejemplo@correo.com"
              className={errors.email ? "input-error" : ""}
              /* Registro del input con sus validaciones */
              {...register("email", {
                required: "El correo electrónico es obligatorio",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "El formato del correo no es válido",
                },
              })}
            />
            {errors.email && (
              <span className="field-error">{errors.email.message}</span>
            )}
          </div>

          {/* Grupo de Contraseña */}
          <div className="form-group">
            <div className="indetificacionImput">
              <span className="material-symbols-outlined icono">lock</span>
              <label htmlFor="password">Contraseña</label>
            </div>

            <input
              type="password"
              id="password"
              placeholder="••••••••"
              className={errors.password ? "input-error" : ""}
              /* Registro del input con sus validaciones */
              {...register("password", {
                required: "La contraseña es obligatoria",
                minLength: {
                  value: 6,
                  message: "La contraseña debe tener al menos 6 caracteres",
                },
              })}
            />
            {errors.password && (
              <span className="field-error">{errors.password.message}</span>
            )}
          </div>

          <button type="submit" className="login-btn">
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
}

export default FormLogin;
