import React from "react";
import "./sobreNosotros.css";

function SobreNosotros() {
  return (
    <div className="contenedorPrimarioNosotros">
      <div className="contenedorPrincipalNosotros">
        {/* Hero / Encabezado */}
        <section className="nosotros-hero">
          <span className="badge-subtitulo">Nuestra Filosofía</span>
          <h2>Somos tu aliado en la construcción de tu mejor versión</h2>
          <p className="descripcion-hero">
            En <strong>Habitum</strong> creemos que las grandes transformaciones
            no ocurren de la noche a la mañana, sino a través de pequeñas
            decisiones diarias repetidas con consistencia.
          </p>
        </section>

        {/* Tarjetas de Misión y Visión */}
        <section className="nosotros-grid-mision">
          <div className="card-mision">
            <div className="icon-box">🎯</div>
            <h3>Nuestra Misión</h3>
            <p>
              Darte las herramientas visuales y analíticas necesarias para
              simplificar la creación de rutinas sostenibles, eliminando la
              fricción de tu día a día.
            </p>
          </div>

          <div className="card-mision">
            <div className="icon-box">📈</div>
            <h3>Nuestra Visión</h3>
            <p>
              Convertirnos en el sistema de acompañamiento personal donde cada
              hábito registrado sea un paso medible hacia tus metas a largo
              plazo.
            </p>
          </div>
        </section>

        {/* Los 4 Pilares del Cambio de Hábitos */}
        <section className="nosotros-pilares">
          <h3>Basado en la ciencia del comportamiento</h3>
          <p className="sub-pilares">
            Diseñamos tu experiencia alrededor de cuatro reglas clave:
          </p>

          <div className="pilares-container">
            <div className="pilar-item">
              <span className="pilar-num">01</span>
              <h4>Hacerlo Obvio</h4>
              <p>
                Diseña tu entorno para que tus señales visuales sean claras e
                ineludibles.
              </p>
            </div>
            <div className="pilar-item">
              <span className="pilar-num">02</span>
              <h4>Hacerlo Atractivo</h4>
              <p>
                Conecta cada hábito con el deseo genuino de alcanzar tus
                aspiraciones.
              </p>
            </div>
            <div className="pilar-item">
              <span className="pilar-num">03</span>
              <h4>Hacerlo Fácil</h4>
              <p>
                Reduce la fricción al mínimo para que empezar no requiera
                esfuerzo.
              </p>
            </div>
            <div className="pilar-item">
              <span className="pilar-num">04</span>
              <h4>Hacerlo Satisfactorio</h4>
              <p>
                Celebra cada logro diario y mantén viva tu racha de progreso.
              </p>
            </div>
          </div>
        </section>

        {/* Llamada a la acción (CTA) final */}
        <section className="nosotros-cta">
          <h3>¿Listo para transformar tus hábitos?</h3>
          <p>
            Empieza a registrar tus metas hoy y toma el control de tu rutina.
          </p>
        </section>
      </div>
    </div>
  );
}

export default SobreNosotros;
