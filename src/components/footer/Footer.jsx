import React from "react";
import "./stylesFooter.css";
import { useForm } from "react-hook-form";

function Footer() {
  const { handleSubmit, register } = useForm();

  const enviar = (data) => {
    console.log("los datos enviados desdes el form son:", data);
  };

  return (
    <footer>
      <div className="formsimple">
        {/* <form action="" onSubmit={handleSubmit(enviar)}>
          <h3>Registrate Ahora!</h3>
          <div className="IconoInput">
            <span class="material-symbols-outlined">mail</span>
            <input
              type="text"
              placeholder="Email"
              {...register("email", { required: true })}
            />
          </div>
          <div className="IconoInput">
            <span class="material-symbols-outlined">lock</span>
            <input type="text" placeholder="***" {...register("password")} />
          </div>

          <input type="submit" className="btnEnviar" />
        </form> */}
      </div>
      <div>
        <p>© 2026 Habitum</p>
        <p>Las peleas no se ganan... las peleas se dan</p>
        <p>Desarrollado por Jhoan Artigas</p>
      </div>
    </footer>
  );
}

export default Footer;
