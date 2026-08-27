import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function CerrarSession() {
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:1234/usuarios/logout", {
      method: "POST",
      credentials: "include", // <-- CRUCIAL: Envía y recibe cookies
    })
      .then((response) => {
        if (response.ok) navigate("/");
      })
      .catch((err) => console.error(err));
  }, []);

  return <div></div>;
}

export default CerrarSession;
