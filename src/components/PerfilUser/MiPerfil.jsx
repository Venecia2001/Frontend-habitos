import React, { useState, useRef, useEffect } from "react";
import "./perfil.css";
import { useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { perfilSchema } from "./validarForm.js";
import { useForm } from "react-hook-form";
import { CambiarPassword } from "./CambiarPassword.jsx";

import { obtenerResumenGeneralHabitosCliente } from "../utilidades/calculoRachaHistorica.js";

function MiPerfil({ user, setUser, recargarDatosUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isEditPassword, setEditPassword] = useState(false);
  const [interruptorDialog, setInterruptorDialog] = useState(false);
  const [habitosParaCalculoRacha, setHabitoParaCalculoRacha] = useState([]);
  const [habitosNormalizados, setHabitosNormalizados] = useState([]);

  const resumen = useMemo(
    () => obtenerResumenGeneralHabitosCliente(habitosNormalizados),
    [habitosNormalizados],
  );

  console.log("estas son las rachas", resumen);

  const dialogPassword = useRef(null);
  const userId = user.id; // o user._id según tu estado

  useEffect(() => {
    const obtnerDatosRachaHistorica = async () => {
      const peticionServidor = await fetch(
        `http://localhost:1234/habitos/habitosHistoricos/${userId}`,
      );

      const respuesta = await peticionServidor.json();
      setHabitoParaCalculoRacha(respuesta);
      console.log("esto llega de poder calcular las rachas", respuesta);
    };

    obtnerDatosRachaHistorica();
  }, []);

  function normalizarHabitosParaRachas(habitosParaCalculoRacha) {
    const lista = Array.isArray(habitosParaCalculoRacha)
      ? habitosParaCalculoRacha
      : habitosParaCalculoRacha
        ? [habitosParaCalculoRacha]
        : [];

    const normalizados = lista.map((h) => {
      const fechasCompletadas = Array.isArray(h.fechasCompletadas)
        ? h.fechasCompletadas
        : typeof h.fechas_csv === "string" && h.fechas_csv.length > 0
          ? h.fechas_csv
              .split(",")
              .map((f) => f.trim())
              .filter(Boolean)
          : [];

      return {
        id: h.id,
        nombre: h.title || h.nombre || "Hábito sin nombre",
        diasSemana: h.dias_semana ?? "",
        fechaInicio: h.fecha_inicio,
        fechasCompletadas,
        totalCompletados:
          Number(h.total_completados ?? fechasCompletadas.length) || 0,
      };
    });

    setHabitosNormalizados(normalizados);
    return normalizados;
  }

  useEffect(() => {
    normalizarHabitosParaRachas(habitosParaCalculoRacha);
  }, [habitosParaCalculoRacha]);

  console.log("esto son los habitos normalizados qlq", habitosNormalizados);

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
          <button
            className="btnCloseDialogPassword"
            onClick={CloseDialogPassword}
          >
            X
          </button>
        </div>

        <CambiarPassword userId={userId} />
      </dialog>

      <div
        className={`perfil-card ${
          user.rol === "admin" ? "perfil-card--admin" : ""
        }`}
      >
        {user.rol === "user" ? (
          <div className="DatosNoOpiniones">
            <h2>Datos</h2>

            <div className="divHabitosYMayorRacha">
              <div>
                <h3>Hábitos</h3>
                <span className="datoValor">
                  {resumen?.habitoMayorRacha?.nombre && (
                    <span>{resumen.habitoMayorRacha.nombre}</span>
                  )}
                </span>{" "}
              </div>
              <div>
                <h3>Racha mas Larga (Dias)</h3>
                <span className="datoValor">
                  {/* {resumen.habitoMayorRacha.rachaHistorica} */}
                  {resumen?.habitoMayorRacha?.rachaHistorica && (
                    <span>{resumen.habitoMayorRacha.rachaHistorica}</span>
                  )}
                </span>{" "}
                {/* Ejemplo de dato */}
              </div>
            </div>

            <div className="habitosConMayorPorcentaje">
              <div className="tipoPorcentajeAndNombre">
                <h3>Hábito con más constancia</h3>
                {<span>{resumen?.mayorConstancia?.nombre}</span>}
              </div>
              <span className="datoPorcentaje">
                {/* {resumen.mayorConstancia.porcentaje}% */}
                {resumen?.mayorConstancia?.porcentaje && (
                  <>
                    <span>{resumen.mayorConstancia.porcentaje}%</span>
                  </>
                )}
              </span>{" "}
              {/* Ejemplo de dato */}
            </div>

            <div className="habitoConMenorPorcentaje">
              <div className="tipoPorcentajeAndNombre">
                <h3>Hábito con menos constancia</h3>
                <span>{resumen?.menorConstancia?.nombre}</span>
              </div>
              <span className="datoPorcentaje">
                {/* {resumen.menorConstancia.porcentaje}% */}
                {resumen?.menorConstancia?.porcentaje && (
                  <>
                    <span>{resumen.menorConstancia.porcentaje}%</span>
                  </>
                )}
              </span>{" "}
              {/* Ejemplo de dato */}
            </div>
          </div>
        ) : (
          <div></div>
        )}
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
          <div
            className={`cuadroPerfilActividad ${
              user.rol === "admin" ? "cuadroPerfilActividadAdmin" : ""
            }`}
          >
            <div className="perfil-info">
              <h2>Datos del Usuario</h2>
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
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn-editar"
                >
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
            <div className="actividadEnLaApp">
              <h4>
                "No subes al nivel de tus metas; caes al nivel de tus sistemas."
              </h4>
              <p> -James Clear</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MiPerfil;
