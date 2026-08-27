import { useEffect } from "react";
import { useForm } from "react-hook-form";

export function TarjetaHabitoDia({ habitoDiario, idUser, onGuardar }) {
  // Cada tarjeta tiene su propia instancia de useForm aislada
  const { register, handleSubmit, setValue, watch, reset } = useForm({
    defaultValues: {
      completado: habitoDiario.completado,
      progreso_actual: habitoDiario.progreso_actual || 0,
    },
  });

  useEffect(() => {
    reset({
      completado: Boolean(habitoDiario.completado),
      progreso_actual: habitoDiario.progreso_actual || 0,
    });
  }, [habitoDiario, reset]);

  const estaCompletado = watch("completado");

  // Al hacer clic en el checkbox, rellenamos o reseteamos el input de progreso
  const handleCheckboxChange = (e) => {
    const marcado = e.target.checked;
    if (marcado && habitoDiario.es_cuantificable) {
      // Si marca completado, se autocompleta con la meta total (ej: 25)
      setValue("progreso_actual", habitoDiario.meta_objetivo);
    } else if (!marcado && habitoDiario.es_cuantificable) {
      // Si desmarca, vuelve a 0
      setValue("progreso_actual", 0);
    }
  };

  const onSubmitTarjeta = (data) => {
    // Armamos el payload específico de ESTE hábito

    const esCompletadoBoolean = Boolean(data.completado);

    const obtenerFechaActual = () => {
      const partes = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Caracas",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).formatToParts(new Date());

      const año = partes.find((p) => p.type === "year").value;
      const mes = partes.find((p) => p.type === "month").value;
      const día = partes.find((p) => p.type === "day").value;

      return `${año}-${mes}-${día}`; // Garantiza YYYY-MM-DD en hora de Venezuela
    };

    const payload = {
      habito_id: habitoDiario.id,
      idUser: idUser,
      fecha: obtenerFechaActual(),
      completado: esCompletadoBoolean,
      progreso_actual: Number(data.progreso_actual),
    };

    onGuardar(payload);
  };

  return (
    <div className="tarjetaHabitoDelDia">
      <div
        className={`titulo_habito ${habitoDiario.completado ? "completado" : "pendiente"}`}
      >
        <h3 className="titleCapitalize">{habitoDiario.title}</h3>
      </div>

      {/* {habitoDiario.es_cuantificable && (
        <h4>
          Objetivo: {habitoDiario.meta_objetivo} {habitoDiario.unidad_medida}
        </h4>
      )} */}

      {habitoDiario.es_cuantificable === 1 ? (
        <p>
          <h4>
            Objetivo: {habitoDiario.meta_objetivo} {habitoDiario.unidad_medida}
          </h4>
        </p>
      ) : null}

      <form onSubmit={handleSubmit(onSubmitTarjeta)}>
        <div className="segmentoDeCompletar">
          <input
            type="checkbox"
            {...register("completado")}
            onChange={(e) => {
              register("completado").onChange(e); // Mantiene el binding de react-hook-form
              handleCheckboxChange(e); // Ejecuta la autocompletación
            }}
          />

          <label>Completado</label>
        </div>

        {habitoDiario.es_cuantificable === 1 ? (
          <div className="divInputAndBtn">
            <input
              type="number"
              {...register("progreso_actual")}
              disabled={estaCompletado} // Opcional: Bloquea el input si ya está marcado como hecho
            />
            <button
              type="submit"
              disabled={habitoDiario.completado}
              className={`btnGuardarProgreso ${habitoDiario.completado ? "btnDesacticado" : "btnActivo"}`}
            >
              Guardar
            </button>
          </div>
        ) : null}

        {habitoDiario.es_cuantificable === 0 ? (
          <button
            type="submit"
            disabled={habitoDiario.completado}
            className={`btnGuardarProgresoNoCuantificable ${habitoDiario.completado ? "btnDesacticado" : "btnActivo"}`}
          >
            Guardar
          </button>
        ) : null}

        <p className="parrafoLugar">Lugar: {habitoDiario.lugar}</p>
      </form>
    </div>
  );
}
