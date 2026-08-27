import React, { useEffect, useState } from "react";
import "./panelEstadistico.css";

function PanelEstadisticoAdmin() {
  const [datosRelevantes, setDatosRelevantes] = useState(null);

  useEffect(() => {
    const getDatosDasboarhd = async () => {
      const peticionServer = await fetch(
        `http://localhost:1234/usuarios/estadisticas`,
      );

      const resultServer = await peticionServer.json();
      console.log("los datos que devuelve el servidor", resultServer);
      setDatosRelevantes(resultServer);
    };

    getDatosDasboarhd();
  }, []);

  return (
    <div className="areaEstadisticasApp">
      <div className="divEstaditicasCentrado">
        <div className="divTitulo">
          <h2 className="tituloEstadisticasApp">Metricas de la App</h2>
        </div>
        <div className="conjuntoDeDatosRelevantes">
          <div className="cardDatosImportantes">
            <span className="cardTitulo">Usuarios registrados</span>
            <span className="cardValor">
              {datosRelevantes?.total_usuarios ?? 0}
            </span>
          </div>

          <div className="cardDatosImportantes">
            <span className="cardTitulo">Hábitos registrados</span>
            <span className="cardValor">
              {datosRelevantes?.total_habitos ?? 0}
            </span>
          </div>

          <div className="cardDatosImportantes">
            <span className="cardTitulo">Hábitos completados</span>
            <span className="cardValor">
              {datosRelevantes?.total_completados ?? 0}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PanelEstadisticoAdmin;
