import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./sidebar.css";
import logo from "../../imagenes/habitoLogo.png";

function Sidebar({ user, setUser }) {
  const navigate = useNavigate();

  // 1. Declarar los hooks AL INICIO del componente (nivel superior)
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  // 2. Función de logout limpia
  const handleLogout = async () => {
    try {
      const respuesta = await fetch("http://localhost:1234/usuarios/logout", {
        method: "POST",
        credentials: "include",
      });
      if (respuesta.ok) {
        setUser(null);
        navigate("/login");
      }
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  if (!user) return null;

  return (
    <>
      {/* Botón flotante fuera del menú para que siempre sea visible en móvil */}
      <button className="btn-menu-mobile" onClick={toggleSidebar}>
        ☰
      </button>

      {/* Backdrop/Overlay para cerrar al hacer clic afuera */}
      <div
        className={`sidebar-overlay ${isOpen ? "active" : ""}`}
        onClick={closeSidebar}
      />

      {/* Contenedor principal de la Sidebar */}
      <aside className={`sidebar-container ${isOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <h2>Hábitos App</h2>
          <button className="btn-close-mobile" onClick={closeSidebar}>
            <span class="material-symbols-outlined">arrow_back_ios</span>
          </button>
          <img src={logo} alt="imagenLogo" width={120} height={90} />
          <span className="user-badge">{user.rol.toUpperCase()}</span>
        </div>

        {/* Enlaces con evento onClick={closeSidebar} para cerrar el menú en móvil tras hacer clic */}
        <nav className="sidebar-menu">
          {user.rol === "admin" ? (
            <>
              <Link
                to="/admin/EstadisticasApp"
                className="menu-item"
                onClick={closeSidebar}
              >
                📊 Dashboard General
              </Link>
              <Link
                to="/admin/dashboard"
                className="menu-item"
                onClick={closeSidebar}
              >
                👥 Gestión de Usuarios
              </Link>
              <Link
                to="/admin/perfilAdmin"
                className="menu-item"
                onClick={closeSidebar}
              >
                ⚙️ Mi Perfil
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/protected"
                className="menu-item"
                onClick={closeSidebar}
              >
                🏠 Mi Inicio
              </Link>
              <Link
                to="/mis-habitos"
                className="menu-item"
                onClick={closeSidebar}
              >
                📅 Mis Hábitos
              </Link>
              <Link to="/perfil" className="menu-item" onClick={closeSidebar}>
                ⚙️ Mi Perfil
              </Link>
            </>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <p className="user-name">👋 {user.name}</p>
            <p className="user-email">{user.email}</p>
          </div>
          <button onClick={handleLogout} className="btn-logout-sidebar">
            Cerrar Sesión
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
