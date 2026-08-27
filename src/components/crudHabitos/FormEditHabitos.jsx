import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

function FormEditHabitos({
  idUser,
  habitoSeleccionado,
  resetear,
  setdialogEdit,
}) {
  const idHabitoSelect = habitoSeleccionado.id;

  const {
    handleSubmit: handleSubmitEditar,
    register: registerEditar,
    watch: watchEditar,
    reset: resetEditar,
    formState: { errors: errorsEditar },
  } = useForm({
    //  aquí los valores por defecto
    // del hábito que se seleccionó para editar.
    defaultValues: {
      idUser: idUser,
      title: "",
      lugar: "",
      fecha_inicio: "",
      nota: "",
      cuantificable: false,
      meta_objetivo: "",
      unidad_medida: "",
      dias_semana: [],
    },
  });

  // 2. Escuchamos cambios en 'habitoSeleccionado' y reseteamos el formulario
  useEffect(() => {
    if (habitoSeleccionado) {
      const fechaFormateada = habitoSeleccionado.fecha_inicio
        ? habitoSeleccionado.fecha_inicio.substring(0, 10)
        : "";

      let diasArray = [];
      if (Array.isArray(habitoSeleccionado.dias_semana)) {
        diasArray = habitoSeleccionado.dias_semana;
      } else if (typeof habitoSeleccionado.dias_semana === "string") {
        // Si viene como string separado por comas: "lunes,martes" -> ["lunes", "martes"]
        diasArray = habitoSeleccionado.dias_semana.split(",");
      }
      resetEditar({
        idUser: idUser,
        title: habitoSeleccionado.title || "",
        lugar: habitoSeleccionado.lugar || "",
        fecha_inicio: fechaFormateada || "",
        nota: habitoSeleccionado.nota || "",
        cuantificable: habitoSeleccionado.es_cuantificable || false,
        meta_objetivo: habitoSeleccionado.meta_objetivo || "",
        unidad_medida: habitoSeleccionado.unidad_medida || "",
        dias_semana: diasArray || [],
      });
    }
  }, [habitoSeleccionado, idUser, resetEditar]);

  //   const enviarDatosActualizados = async (data) => {
  //     const peticionForm = await fetch(
  //       `http://localhost:1234/habitos/${idHabitoSelect}`,
  //       {
  //         method: "PATCH",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify(data),
  //       },
  //     );

  //     const result = await peticionForm.json();

  //     if (!result.ok) {
  //       console.log("El servidor rechazó la solicitud");
  //       return;
  //     }

  //     console.log("Habitos actualizado con éxito:", result);
  //   };

  const enviarDatosActualizados = async (data) => {
    try {
      const peticionForm = await fetch(
        `http://localhost:1234/habitos/${idHabitoSelect}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      // 1. Validamos PRIMERO si la petición HTTP falló
      if (!peticionForm.ok) {
        // Si el servidor responde con HTML de error, lo leemos como texto para no romper el código
        const textoError = await peticionForm.text();
        console.error(
          "El servidor rechazó la solicitud con estatus:",
          peticionForm.status,
        );
        console.error("Respuesta del servidor:", textoError); // Aquí verás el error de tu backend
        return;
      }

      // 2. Si todo salió bien, ahora sí convertimos con seguridad a JSON
      const result = await peticionForm.json();
      console.log("Hábito actualizado con éxito:", result);
      resetear((prev) => !prev);
      setdialogEdit(false);
    } catch (error) {
      // Captura fallas de red (ej: si el servidor de localhost:1234 está apagado)
      console.error("Error de red o conexión:", error);
    }
  };

  const esCuantificableEdit = watchEditar("cuantificable");

  return (
    <div className="divDialogEdit">
      <form action="" onSubmit={handleSubmitEditar(enviarDatosActualizados)}>
        <h2>Formulario de Edicion</h2>
        <div className="cajaLabelInputForm">
          <input type="hidden" {...registerEditar("idUser")} />
          <label htmlFor="">Titulo</label>
          <input type="text" {...registerEditar("title", { required: true })} />
        </div>

        <div className="cajaLabelInputForm">
          <label htmlFor="">Lugar de la actividad</label>
          <input type="text" {...registerEditar("lugar", { required: true })} />
        </div>

        <div className="cajaLabelInputForm">
          <label htmlFor="">fecha de Inicio</label>
          <input
            type="date"
            {...registerEditar("fecha_inicio", { required: true })}
          />
        </div>

        <div className="cajaLabelInputForm">
          <label>¿Qué días vas a practicar este hábito?</label>
          <div className="contenedor-dias">
            {[
              { label: "L", value: "lunes" },
              { label: "M", value: "martes" },
              { label: "M", value: "miercoles" },
              { label: "J", value: "jueves" },
              { label: "V", value: "viernes" },
              { label: "S", value: "sabado" },
              { label: "D", value: "domingo" },
            ].map((dia) => (
              <label key={dia.value} className="checkbox-dia-label">
                <input
                  type="checkbox"
                  value={dia.value}
                  {...registerEditar("dias_semana", {
                    required: "Debes seleccionar al menos un día",
                  })}
                />
                <span>{dia.label}</span>
              </label>
            ))}
          </div>
          {/* Mensaje de error por si no eligen ningún día */}
          {errorsEditar.dias_semana && (
            <span className="error-text">
              {errorsEditar.dias_semana.message}
            </span>
          )}
        </div>

        <div className="cajaLabelInputForm">
          <label htmlFor="">Nota</label>
          <input type="text" {...registerEditar("nota", { required: true })} />
        </div>

        <div className="cajaLabelInputForm">
          <label htmlFor="">¿Es Cuantificable tu Habito?</label>
          <input type="checkbox" {...registerEditar("cuantificable")} />
        </div>

        {esCuantificableEdit && (
          <>
            <div className="cajaLabelInputForm">
              <label htmlFor="">¿Cuánto quieres lograr?</label>
              <input
                type="number"
                {...registerEditar("meta_objetivo", { required: true })}
              />
            </div>

            <div className="cajaLabelInputForm">
              <label htmlFor="">Unidad de medida</label>
              <select {...registerEditar("unidad_medida", { required: true })}>
                <option value="litros">Litros</option>
                <option value="minutos">Minutos</option>
                <option value="horas">Horas</option>
                <option value="kilometros">Km</option>
                <option value="repeticiones">Repeticiones</option>
              </select>
            </div>
          </>
        )}

        <input type="submit" value="Editar" className="btnEditHabito" />
      </form>
    </div>
  );
}

export default FormEditHabitos;
