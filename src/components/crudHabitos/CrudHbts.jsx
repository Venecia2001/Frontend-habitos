import React, { useEffect, useRef, useState } from "react";
import "./crudHbts.css";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import FormEditHabitos from "./FormEditHabitos";

function CrudHbts({ user }) {
  const [habitosList, setHabitosList] = useState([]);
  const [habitoSeleccionadoEdit, setHabitoSeleccionadoEdit] = useState([]);
  const [dialogEditar, setDialogEdit] = useState(false);

  const [changeHabitos, setChangeHabitos] = useState(false);
  const [inputSearch, setInputSearch] = useState("");
  const [btnDialogCreateHabito, setBtnDialogCreateHabito] = useState(false);

  const dialogRef = useRef(null);
  const dialogRefEdit = useRef(null);

  const [paginaActual, setPaginaActual] = useState(1);
  const habitosPorPagina = 8;

  console.log("los habitos ya fueron servidos ", habitosList);

  const totalPaginas = Math.max(
    1,
    Math.ceil(habitosList.length / habitosPorPagina),
  );
  const paginaSegura = Math.min(paginaActual, totalPaginas);
  const indiceInicio = (paginaSegura - 1) * habitosPorPagina;
  const habitosVisibles = habitosList.slice(
    indiceInicio,
    indiceInicio + habitosPorPagina,
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (btnDialogCreateHabito) {
      if (!dialog.open) dialog.showModal();
      dialog.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      if (dialog.open) dialog.close();
    }
  }, [btnDialogCreateHabito]);

  useEffect(() => {
    const dialogEdit = dialogRefEdit.current;
    if (!dialogEdit) return;

    if (dialogEditar) {
      if (!dialogEdit.open) dialogEdit.showModal();
      dialogEdit.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      if (dialogEdit.open) dialogEdit.close();
    }
  }, [dialogEditar]);

  useEffect(() => {
    if (!user || !user.id) return;

    const obtenerHabitos = async () => {
      try {
        const respuesta = await fetch(
          `http://localhost:1234/habitos/${user.id}`,
        );
        const datos = await respuesta.json();
        console.log(habitosList);
        setHabitosList(datos);
      } catch (error) {
        console.error("Error al obtener los hábitos:", error);
      }
    };

    obtenerHabitos();
  }, [user, changeHabitos]);

  const valorBusqueada = (e) => {
    console.log("este es el evento del btn", e.target.value);
    setInputSearch(e.target.value);
  };

  const peticionBusqueda = async () => {
    // let caracteresLimpios = inputSearch.thim();
    // Opcional: si la búsqueda está vacía, puedes volver a cargar todos los hábitos
    if (!inputSearch.trim()) {
      setChangeHabitos(!changeHabitos);
      return;
    }

    if (inputSearch.trim().length < 3) {
      return; // No hace la petición al backend
    }

    const payload = {
      title: inputSearch,
    };

    const peticionServidor = await fetch(
      `http://localhost:1234/habitos/searchTitle/${user.id}`,
      {
        method: "post",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    const resultadodeBusqueda = await peticionServidor.json();
    console.log(resultadodeBusqueda);
    setHabitosList(resultadodeBusqueda);
  };

  // useEffect con Debounce para la búsqueda automática
  useEffect(() => {
    const timer = setTimeout(() => {
      const busquedaLimpia = inputSearch.trim();

      // 1. Si está vacío, recargamos la lista completa
      if (busquedaLimpia.length === 0) {
        setChangeHabitos(!changeHabitos);
        return;
      }

      // 2. Si tiene menos de 3 caracteres, bloqueamos la búsqueda
      if (busquedaLimpia.length < 3) {
        return; // No hace la petición al backend
      }

      // 3. Si tiene 3 o más caracteres, buscamos en el servidor
      peticionBusqueda();
    }, 500);

    return () => clearTimeout(timer);
  }, [inputSearch]);

  const obtenerFechaActual = () => {
    const hoy = new Date();
    const yyyy = hoy.getFullYear();
    const mm = String(hoy.getMonth() + 1).padStart(2, "0"); // Los meses van de 0 a 11
    const dd = String(hoy.getDate()).padStart(2, "0");

    return `${yyyy}-${mm}-${dd}`; // Resultado: "2026-07-11"
  };

  const {
    handleSubmit,
    register,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      idUser: user.id,
      fecha_inicio: obtenerFechaActual(), // Esto le asigna el valor inicial automático
      cuantificable: false,
    },
    shouldUnregister: true,
  });

  console.log("Errores actuales del formulario:", errors);

  const enviarDatos = async (data) => {
    console.log(data);
    const peticionForm = await fetch("http://localhost:1234/habitos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await peticionForm.json();
    if (result) {
      console.log("lo que devuelve el servidor a la hora de crear es:", result);
      reset();
      setBtnDialogCreateHabito(false);
      setChangeHabitos(!changeHabitos);
    }

    if (!result.ok) {
      console.log("El servidor rechazó la solicitud");
      return;
    }
  };

  // "Vigila" el estado del checkbox en tiempo real
  const esCuantificable = watch("cuantificable");

  const handleEditar = (idHabito) => {
    const habitoParaEditar = habitosList.find(
      (habitoEdit) => habitoEdit.id === idHabito,
    );

    if (habitoParaEditar) {
      setHabitoSeleccionadoEdit(habitoParaEditar);
      setDialogEdit(true);
      console.log("se esta preparando pra editr");
    }
  };

  const handleEliminar = async (idHabito) => {
    const confirmar = window.confirm(
      "¿Estás seguro de que deseas eliminar este hábito?",
    );

    if (!confirmar) {
      return; // Si el usuario presiona "Cancelar", la función se detiene aquí
    }

    const peticionForm = await fetch(
      `http://localhost:1234/habitos/${idHabito}`,
      {
        method: "DELETE",
      },
    );

    const resultadoEliminacion = peticionForm.json();
    if (resultadoEliminacion) {
      console.log(resultadoEliminacion);
      setChangeHabitos(!changeHabitos);
    }
  };

  const handleOpenDialog = () => {
    setBtnDialogCreateHabito(true);
  };

  const handleClose = () => {
    setDialogEdit(false);
  };

  const handleCloseCreate = () => {
    setBtnDialogCreateHabito(false);
  };

  return (
    <div className="contedorCrudHabitos">
      <div className="divCentradoCrud">
        <h2 className="tituloTable">Habitos Registrados</h2>
        <div className="contenedorButtonAggHabt">
          <button onClick={handleOpenDialog}>Crear Habito</button>
          <div className="buscarHabito">
            <input
              type="text"
              placeholder="Buscar hábito..."
              value={inputSearch}
              onChange={valorBusqueada}
            />
            <button className="btnBusquedaHabito" onClick={peticionBusqueda}>
              Buscar
            </button>
          </div>
        </div>

        <dialog className="dialogFormCreate" ref={dialogRef}>
          <div className="formCrateHabito">
            <button className="btnClose" onClick={handleCloseCreate}>
              X
            </button>
            <form action="" onSubmit={handleSubmit(enviarDatos)}>
              <h2>Crea un Nuevo Habito</h2>
              <div className="cajaLabelInputForm">
                <input type="hidden" {...register("idUser")} />
                <label htmlFor="">Titulo</label>
                <input
                  type="text"
                  {...register("title", {
                    required: true,
                    minLength: {
                      value: 3,
                      message: "El título debe tener como mínimo 3 caracteres",
                    },
                  })}
                />
                {errors.title && (
                  <span className="error-text">{errors.title.message}</span>
                )}
              </div>

              <div className="cajaLabelInputForm">
                <label htmlFor="">Lugar de la actividad</label>
                <input
                  type="text"
                  {...register("lugar", {
                    required: "El título es obligatorio",
                  })}
                />
                {errors.lugar && (
                  <span className="error-text">{errors.lugar.message}</span>
                )}
              </div>

              <div className="cajaLabelInputForm">
                <label htmlFor="">fecha de Inicio</label>
                <input
                  type="date"
                  {...register("fecha_inicio", {
                    required: "La fecha es obligatoria",
                  })}
                />
                {errors.fecha_inicio && (
                  <span className="error-text">
                    {errors.fecha_inicio.message}
                  </span>
                )}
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
                        {...register("dias_semana", {
                          required: "Debes seleccionar al menos un día",
                        })}
                      />
                      <span>{dia.label}</span>
                    </label>
                  ))}
                </div>
                {/* Mensaje de error por si no eligen ningún día */}
                {errors.dias_semana && (
                  <span className="error-text">
                    {errors.dias_semana.message}
                  </span>
                )}
              </div>

              <div className="cajaLabelInputForm">
                <label htmlFor="">Nota</label>
                <input type="text" {...register("nota")} />
              </div>

              <div className="cajaLabelInputForm cajaconCheckbox">
                <label htmlFor="">¿Es Cuantificable tu Habito?</label>
                <input type="checkbox" {...register("cuantificable")} />
              </div>

              {esCuantificable && (
                <>
                  <div className="cajaLabelInputForm">
                    <label htmlFor="">¿Cuánto quieres lograr?</label>
                    <input
                      type="number"
                      {...register("meta_objetivo", {
                        required:
                          "La cantidad es obligatoria si el Habito es Cuantificable",
                      })}
                    />
                    {errors.meta_objetivo && (
                      <span className="error-text">
                        {errors.meta_objetivo.message}
                      </span>
                    )}
                  </div>

                  <div className="cajaLabelInputForm cajaConSelect">
                    <label htmlFor="">Unidad de medida</label>
                    <select {...register("unidad_medida", { required: true })}>
                      <option value="litros">Litros</option>
                      <option value="minutos">Minutos</option>
                      <option value="horas">Horas</option>
                      <option value="kilometros">Km</option>
                      <option value="repeticiones">Repeticiones</option>
                    </select>
                  </div>
                </>
              )}

              <input type="submit" value="Enviar" className="btnEnviarHabito" />
            </form>
          </div>
        </dialog>

        <div className="listaHabitos">
          <table className="tabla-registro">
            <thead>
              <tr>
                <th>Titulo</th>
                <th>Lugar</th>
                <th>Fecha de Inicio</th>
                <th>Cuantificable</th>
                <th>Cantidad</th>
                <th>Unidad de Medida</th>
                <th>Dias pautados</th>
                <th>Editar</th>
                <th>Eliminar</th>
                <th>Estadisticas</th>
              </tr>
            </thead>
            <tbody>
              {habitosVisibles &&
                habitosVisibles?.map((habito) => (
                  <tr key={habito.id}>
                    <td className="resaltadoCuandoEsResponsive">
                      {habito.title}
                    </td>
                    <td>{habito.lugar}</td>
                    <td>
                      {new Date(habito.fecha_inicio).toLocaleDateString()}
                    </td>
                    <td>{habito.es_cuantificable === 1 ? "Sí" : "No"}</td>
                    <td>
                      {habito.es_cuantificable === 1
                        ? habito.meta_objetivo
                        : "-"}
                    </td>
                    <td>
                      {habito.es_cuantificable === 1
                        ? habito.unidad_medida
                        : "-"}
                    </td>
                    <td>{habito.dias_semana}</td>

                    <th>
                      <button
                        className="BtnEditarTable"
                        onClick={() => handleEditar(habito.id)}
                      >
                        📝
                      </button>
                    </th>
                    <th>
                      <button
                        className="BtnDeleteTable"
                        onClick={() => handleEliminar(habito.id)}
                      >
                        🗑️
                      </button>
                    </th>
                    <th>
                      <Link
                        to={`/mis-habitos/${habito.id}`}
                        className="enlace-estadisticas"
                      >
                        📊
                      </Link>
                    </th>
                  </tr>
                ))}
            </tbody>
            <tfoot>
              <tr>
                <td
                  colSpan="10"
                  style={{
                    textAlign: "right",
                    fontWeight: "bold",
                  }}
                >
                  Total de hábitos registrados:{" "}
                  {habitosList ? habitosList.length : 0}
                </td>
              </tr>
            </tfoot>
          </table>

          {/* Controles de paginación */}
          {habitosVisibles.length > 0 && (
            <div className="paginacionHabitos">
              <button
                type="button"
                disabled={paginaSegura === 1}
                onClick={() => setPaginaActual((prev) => Math.max(1, prev - 1))}
              >
                Anterior
              </button>

              <span>
                Página {paginaSegura} de {totalPaginas} ({habitosList.length}{" "}
                habitos)
              </span>

              <button
                type="button"
                disabled={paginaSegura === totalPaginas}
                onClick={() =>
                  setPaginaActual((prev) => Math.min(totalPaginas, prev + 1))
                }
              >
                Siguiente
              </button>
            </div>
          )}
        </div>
        <dialog className="dialogFormEdit" ref={dialogRefEdit}>
          <button className="btnClose" onClick={handleClose}>
            X
          </button>
          <FormEditHabitos
            idUser={user.id}
            habitoSeleccionado={habitoSeleccionadoEdit}
            resetear={setChangeHabitos}
            setdialogEdit={setDialogEdit}
          />
        </dialog>
      </div>
    </div>
  );
}

export default CrudHbts;
