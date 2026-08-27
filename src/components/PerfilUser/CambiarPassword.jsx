import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cambiarPasswordSchema } from "./validacionPassword.js";

export function CambiarPassword({ userId }) {
  const [serverMessage, setServerMessage] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(cambiarPasswordSchema),
  });

  const onSubmit = async (data) => {
    setServerMessage(null);
    console.log("es lo que envio al servidor", data);
    try {
      const response = await fetch(
        `http://localhost:1234/usuarios/cambioPassword/${userId}`,
        {
          method: "PUT", // o POST/PUT según definas en tu router
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            passwordActual: data.passwordActual,
            nuevaPassword: data.nuevaPassword,
          }),
        },
      );

      const resData = await response.json();

      if (!response.ok) {
        throw new Error(resData.error || "Error al cambiar la contraseña");
      }

      setServerMessage({
        type: "success",
        text: "¡Contraseña actualizada con éxito!",
      });
      reset(); // Limpia los campos del formulario
    } catch (error) {
      setServerMessage({ type: "error", text: error.message });
    }
  };

  return (
    <div className="perfil-card-password">
      <h2>Cambiar Contraseña</h2>

      {serverMessage && (
        <div className={`mensaje-servidor ${serverMessage.type}`}>
          {serverMessage.text}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="perfil-form-password">
        <div className="form-group">
          <label>Contraseña Actual</label>
          <input type="password" {...register("passwordActual")} />
          {errors.passwordActual && (
            <span className="error">{errors.passwordActual.message}</span>
          )}
        </div>

        <div className="form-group">
          <label>Nueva Contraseña</label>
          <input type="password" {...register("nuevaPassword")} />
          {errors.nuevaPassword && (
            <span className="error">{errors.nuevaPassword.message}</span>
          )}
        </div>

        <div className="form-group">
          <label>Confirmar Nueva Contraseña</label>
          <input type="password" {...register("confirmarPassword")} />
          {errors.confirmarPassword && (
            <span className="error">{errors.confirmarPassword.message}</span>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" disabled={isSubmitting} className="btn-guardar">
            {isSubmitting ? "Actualizando..." : "Actualizar Contraseña"}
          </button>
          {/* <button type="button" onClick={onCancel} className="btn-cancelar">
            Cancelar
          </button> */}
        </div>
      </form>
    </div>
  );
}
