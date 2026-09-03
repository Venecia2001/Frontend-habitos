import React, { useState, useRef, useEffect } from "react";
import "./perfil.css";
import { zodResolver } from "@hookform/resolvers/zod";
import { perfilSchema } from "./validarForm.js";
import { useForm } from "react-hook-form";
import { CambiarPassword } from "./CambiarPassword.jsx";

function MiPerfil({ user, setUser, recargarDatosUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isEditPassword, setEditPassword] = useState(false);
  const [interruptorDialog, setInterruptorDialog] = useState(false);

  const dialogPassword = useRef(null);
  const userId = user.id; // o user._id según tu estado
  console.log("este es el Id", userId);

  useEffect(() => {
    const dialog = dialogPassword.current;
    if (!dialog) return;

    if (interruptorDialog) {
      if (!dialog.open) dialog.showModal();
      dialog.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      if (dialog.open) dialog.close();
    }
  }, [interruptorDialog]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(perfilSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
    },
  });

  const onSubmit = async (data) => {
    console.log(data);
    try {
      const peticionEdit = await fetch(
        `http://localhost:1234/usuarios/editUsurio/${userId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      const resultPeticion = await peticionEdit.json();
      console.log(resultPeticion);
      if (resultPeticion.success) {
        // Opción A: Actualizas el estado con la respuesta directa del servidor
        setUser((prevUser) => ({
          ...prevUser,
          ...resultPeticion.data,
        }));
        recargarDatosUser();
      }

      setIsEditing(false);
    } catch (error) {
      console.error("Error al actualizar:", error);
    }
  };

  const openModalPassword = () => {
    console.log("listo para editar tu contraseña chaval");
    setInterruptorDialog(true);
  };

  const CloseDialogPassword = () => {
    setInterruptorDialog(false);
  };

  const handleCancel = () => {
    reset(); // Restaura los valores iniciales
    setIsEditing(false);
  };
  return (
    <div className="espacioParaPerfil">
      <dialog className="diaologPassword" ref={dialogPassword}>
        <div className="tituloAndButtonPassword">
          <h2>Editar el password</h2>
          <button
            className="btnCloseDialogPassword"
            onClick={CloseDialogPassword}
          >
            X
          </button>
        </div>

        <CambiarPassword userId={userId} />
      </dialog>
      <div className="perfil-card">
        <h2>Datos del Usuario</h2>

        {isEditing ? (
          <form onSubmit={handleSubmit(onSubmit)} className="perfil-form">
            <div className="form-group">
              <label>Nombre</label>
              <input type="text" {...register("name")} />
              {errors.name && (
                <span className="error">{errors.name.message}</span>
              )}
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" {...register("email")} />
              {errors.email && (
                <span className="error">{errors.email.message}</span>
              )}
            </div>

            <div className="form-actions">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-guardar"
              >
                {isSubmitting ? "Guardando..." : "Guardar Cambios"}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="btn-cancelar"
              >
                Cancelar
              </button>
            </div>
          </form>
        ) : (
          <div className="perfil-info">
            <p>
              <strong>Nombre:</strong> {user?.name}
            </p>
            <p>
              <strong>Email:</strong> {user?.email}
            </p>
            <p>
              <strong>Contraseña:</strong> ••••••••
            </p>
            <p>
              <strong>Rol:</strong>{" "}
              <span className="badge-rol">{user?.rol}</span>
            </p>

            <div className="perfil-acciones">
              <button onClick={() => setIsEditing(true)} className="btn-editar">
                Editar Datos
              </button>
              <button
                onClick={() => openModalPassword()}
                className="btn-editar"
              >
                Cambiar Contraseña
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MiPerfil;
