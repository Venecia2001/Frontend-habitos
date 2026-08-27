import React, { useEffect, useState } from "react";
import "./panelUser.css";
import { useForm } from "react-hook-form";
import { TarjetaHabitoDia } from "./TarjetaHabitoDia";

function PanelControlUser({ user }) {
  const [habitosDelDia, setHabitosDelDia] = useState(null);
  const [filtro, setFiltro] = useState("todos");

  // 2. Filtrar el arreglo en tiempo de ejecución según el estado del filtro
  const habitosFiltrados = habitosDelDia?.filter((habito) => {
    if (filtro === "completados") return habito.completado === 1;
    if (filtro === "pendientes") return habito.completado !== 1;
    return true; // 'todos'
  });

  const enviarAlBackend = async (datosHistorial) => {
    console.log("Enviando solo este hábito:", datosHistorial);
    // Agregamos la fecha local exacta

    try {
      const res = await fetch("http://localhost:1234/habitos/historial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datosHistorial),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("El servidor devolvió un error (HTML):", errorText);
        return;
      }

      const data = await res.json();
      console.log("Respuesta servidor:", data);

      setHabitosDelDia((prevHabitos) =>
        prevHabitos.map((habito) => {
          // Comparamos id del hábito con el habito_id devuelto por el servidor
          if (habito.id === data.habito_id) {
            return {
              ...habito,
              completado: Boolean(data.completado),
              progreso_actual: data.progreso_actual,
            };
          }
          return habito;
        }),
      );
    } catch (error) {
      console.error("Error al guardar historial:", error);
    }
  };

  if (!user) return <p>Cargando datos del usuario...</p>;

  const idUser = user.id;
  const obtenerDiaActual = () => {
    const hoy = new Date();

    // Obtiene el nombre completo del día en español (ej: "lunes", "martes")
    const dia = hoy.toLocaleDateString("es-ES", { weekday: "long" });

    // Limpiamos tildes (por si acaso devuelve "miércoles" o "sábado")
    // para que coincida exactamente con los valores de tu formulario/Base de Datos
    return dia
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  };

  // Ejemplo de uso:
  const diaActual = obtenerDiaActual();

  useEffect(() => {
    async function habitosPorDia() {
      const peticionGetHabitos = await fetch(
        `http://localhost:1234/habitos/por-dia?idUser=${idUser}&dia=${diaActual}`,
      );

      const resultadoFiltradoDia = await peticionGetHabitos.json();
      if (resultadoFiltradoDia) {
        console.log("el filtrado fue de forma correcta");
        setHabitosDelDia(resultadoFiltradoDia);
      }
    }

    habitosPorDia();
  }, [diaActual]);

  console.log(habitosDelDia);
  // const fitradoPorCompletados = () => {
  //   const habitosCompletados = habitosDelDia.filter((h) => h.completado === 1);

  //   console.log("estos son los habitos completados", habitosCompletados);
  // };

  return (
    <div className="contedorPrincipalPanel">
      <div className="CabezeraDatosUsuario">
        <h1>Tus Habitos del Dia</h1>
        <h2>¡Hola, {user.name}! 👋</h2>
      </div>
      <div className="PanelInformativoDeHabitos">
        <div>
          <h2>Control Habitos</h2>
        </div>
        <div className="FiltroCompletados">
          <label htmlFor="">Filtrar por Estado</label>
          <div className="btnDefinirEstado">
            <button
              className={filtro === "completados" ? "activo" : ""}
              onClick={() => setFiltro("completados")}
            >
              Completados
            </button>
            <button
              className={filtro === "pendientes" ? "activo" : ""}
              onClick={() => setFiltro("pendientes")}
            >
              Por Completar
            </button>
            <button
              className={filtro === "todos" ? "activo" : ""}
              onClick={() => setFiltro("todos")}
            >
              Todos
            </button>
          </div>
        </div>
      </div>

      <div className="habitosDelDia">
        <div className="contenedorSecundarioCentrado">
          {habitosFiltrados?.map((habitoDiario) => (
            <TarjetaHabitoDia
              key={habitoDiario.id}
              habitoDiario={habitoDiario}
              idUser={idUser}
              onGuardar={enviarAlBackend}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PanelControlUser;
