import { useEffect, useState } from "react";
import Header from "./components/header/Header";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import InterfazInit from "./components/interfazInicial/InterfazInit";
import InterfazInformativa from "./components/seccionInformativa/InterfazInformativa";
import ListShow from "./components/listHabitos/ListShow";
import Footer from "./components/footer/Footer";
import TarjetasSugerencias from "./components/tarjetaRecomendacion/TarjetasSugerencias";
import FormRegistro from "./components/registroUsuarios/FormRegistro";
import GraficasHabitos from "./components/graficas/GraficasHabitos";
import SobreNosotros from "./components/sobreNosotros/SobreNosotros";
import FormLogin from "./components/formLogin/FormLogin";
import PanelControlUser from "./components/panelUsuario/PanelControlUser";
import ProtectedRoute from "./components/protectedRuotes/ProtectedRoute";
import CerrarSession from "./components/sesionClosed/CerrarSession";
import PanelAdmin from "./components/panelAdministrados/PanelAdmin";
import Sidebar from "./components/menuLateral/Sidebar";
import CrudHbts from "./components/crudHabitos/CrudHbts";
import EstadisticaHabito from "./components/estadisticas/EstadisticaHabito";
import MiPerfil from "./components/PerfilUser/MiPerfil";
import PanelEstadisticoAdmin from "./components/panelControlAdmin/PanelEstadisticoAdmin";
import HabitosPiezas from "./components/seccionInformativa/HabitosPiezas";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshUser, setrefreshUser] = useState(false);

  console.log("estos son los datos del user que la plataforma usa", user);

  // Verificar si hay sesión activa en el backend al cargar la app
  useEffect(() => {
    fetch("http://localhost:1234/usuarios/protected", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include", //CRÍTICO para que viajen las cookies de sesión
    })
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("No autenticado");
      })
      .then((data) => {
        setUser(data.usuario); // Guardamos los datos del usuario en el estado
        setLoading(false);
      })
      .catch(() => {
        setUser(null);
        setLoading(false);
      });
  }, [refreshUser]);

  const recargarDatosUser = () => {
    setrefreshUser(!refreshUser);
  };
  console.log("este es el usuario", user);

  return (
    <BrowserRouter>
      {!user && <Header user={user} />}

      <Routes>
        <Route
          path="/"
          element={
            <>
              <InterfazInit />
              <HabitosPiezas />
              <ListShow />
              <TarjetasSugerencias />
              <GraficasHabitos />
              <Footer />
            </>
          }
        />
        <Route path="/registro" element={<FormRegistro />} />
        <Route path="/nosotros" element={<SobreNosotros />} />
        {/* <Route path="/login" element={<FormLogin />} /> */}
        {/* Pasamos setUser al Login para que actualice el estado al iniciar sesión */}
        <Route path="/login" element={<FormLogin setUser={setUser} />} />
        <Route path="/logout" element={<CerrarSession />} />

        {/* Rutas Protegidas en grupo */}
        <Route
          element={
            <ProtectedRoute
              user={user}
              loading={loading}
              rolesPermitidos={["user"]}
            />
          }
        >
          {/* 🚨 LA CORRECCIÓN: Agregamos este Route intermedio con path="/*" */}
          <Route
            path="/*" // Atrapa todas las sub-rutas de este bloque
            element={
              <div className="layout-principal-app">
                {/* El Sidebar se queda fijo a la izquierda */}
                <Sidebar user={user} setUser={setUser} />

                <main className="contenido-principal-pantallas">
                  {/* El intercambiador de pantallas dinámico en el centro */}
                  <Routes>
                    <Route
                      path="protected"
                      element={<PanelControlUser user={user} />}
                    />
                    <Route
                      path="mis-habitos"
                      element={<CrudHbts user={user} />}
                    />
                    <Route
                      path="mis-habitos/:idHabito"
                      element={<EstadisticaHabito user={user} />}
                    />
                    <Route
                      path="/perfil"
                      element={
                        <MiPerfil
                          user={user}
                          setUser={setUser}
                          recargarDatosUser={recargarDatosUser}
                        />
                      }
                    />
                  </Routes>
                </main>
              </div>
            }
          />
        </Route>

        <Route
          element={
            <ProtectedRoute
              user={user}
              loading={loading}
              rolesPermitidos={["admin"]}
            />
          }
        >
          {/* 🚨 CORRECCIÓN 1: Cambiamos "/*" por "/admin/*" para que este bloque domine solo las URLs de administración */}
          <Route
            path="/admin/*"
            element={
              <div className="layout-principal-app">
                <Sidebar user={user} setUser={setUser} />

                <main className="contenido-principal-pantallas">
                  <Routes>
                    {/* 🚨 CORRECCIÓN 2: Como el padre ya dice "/admin", aquí solo pones lo que sigue, es decir, "dashboard" */}
                    <Route
                      path="dashboard"
                      element={<PanelAdmin user={user} />}
                    />
                    <Route
                      path="EstadisticasApp"
                      element={<PanelEstadisticoAdmin user={user} />}
                    />

                    <Route
                      path="perfilAdmin"
                      element={
                        <MiPerfil
                          user={user}
                          setUser={setUser}
                          recargarDatosUser={recargarDatosUser}
                        />
                      }
                    />
                    {/* Si mañana creas gestión de usuarios, sería: path="usuarios" */}
                  </Routes>
                </main>
              </div>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
