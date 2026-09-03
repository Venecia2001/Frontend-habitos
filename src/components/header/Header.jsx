import React, { useState } from "react";
import "./headerStyles.css";
import { Link } from "react-router-dom";
import logo from "../../imagenes/habitoLogo.png";

function Header({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header>
      <div className="logoHA">
        <h2>Habitum</h2>
        <img src={logo} alt="imagenLogo" width={120} height={90} />
      </div>

      {/* <ul className="enlaces_header">
        <li>
          <Link to="/" className="inicioEnlace">
            Inicio
          </Link>
        </li>
        <li>
          <Link to="/registro">Registro</Link>
        </li>
        {user ? null : (
          <li>
            <Link to="/login">Inicio Sesion</Link>
          </li>
        )}

        {user ? (
          <li>
            <Link to="/logout">Cerrar Session</Link>
          </li>
        ) : null}

        <li>
          <Link to="/nosotros">Sobre Nosotros</Link>
        </li>
        <li>
          <Link to="">Habitos</Link>
        </li>
      </ul> */}
      <nav class="navbar">
        <button className="hamburger-btn" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-links ${isOpen ? "active" : ""}`}>
          <li>
            <Link to="/" className="inicioEnlace">
              Inicio
            </Link>
          </li>
          <li>
            <Link to="/registro">Registro</Link>
          </li>
          {user ? null : (
            <li>
              <Link to="/login">Inicio Sesion</Link>
            </li>
          )}

          {user ? (
            <li>
              <Link to="/logout">Cerrar Session</Link>
            </li>
          ) : null}

          <li>
            <Link to="/nosotros">Sobre Nosotros</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
