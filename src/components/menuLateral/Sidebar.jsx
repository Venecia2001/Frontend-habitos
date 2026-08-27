import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./sidebar.css";
import logo from "../../imagenes/habitoLogo.png";

function Sidebar({ user, setUser }) {
  const navigate = useNavigate();

  // Función de logout que ya maneja tu petición POST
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
    <aside className="sidebar-container">
      {/* Sección Superior: Logo o Nombre de la App */}
      <div className="sidebar-logo">
        <h2>Hábitos App</h2>
        <img src={logo} alt="imagenLogo" width={120} height={90} />
        <span className="user-badge">{user.rol.toUpperCase()}</span>
      </div>

      {/* Sección Media: Enlaces dinámicos según el Rol */}
      <nav className="sidebar-menu">
        {user.rol === "admin" ? (
          /* ================= ENLACES DEL ADMINISTRADOR ================= */
          <>
            <Link to="/admin/EstadisticasApp" className="menu-item">
              📊 Dashboard General
            </Link>
            <Link to="/admin/dashboard" className="menu-item">
              👥 Gestión de Usuarios
            </Link>
            <Link to="/admin/perfilAdmin" className="menu-item">
              ⚙️ Mi Perfil
            </Link>
          </>
        ) : (
          /* ================= ENLACES DEL USUARIO COMÚN ================= */
          <>
            <Link to="/protected" className="menu-item">
              🏠 Mi Inicio
            </Link>
            <Link to="/mis-habitos" className="menu-item">
              📅 Mis Hábitos
            </Link>
            <Link to="/perfil" className="menu-item">
              ⚙️ Mi Perfil
            </Link>
          </>
        )}
      </nav>

      {/* Sección Inferior: Información del usuario conectado y Logout */}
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
  );
}

export default Sidebar;
