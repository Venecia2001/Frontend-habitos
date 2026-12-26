import React, { useEffect, useState } from "react";
import "./panelAdmin.css";
import { useForm } from "react-hook-form";

function PanelAdmin() {
  const [usuarios, setUsuarios] = useState([]);
  const [rolesBd, setRolesBd] = useState([]);
  const [estatusBd, setEstatusBd] = useState([]);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [recargarDatos, setRecargarDatos] = useState(false);

  const [paginaActual, setPaginaActual] = useState(1);
  const userPorPagina = 8;

  const totalPaginas = Math.max(1, Math.ceil(usuarios.length / userPorPagina));
  const paginaSegura = Math.min(paginaActual, totalPaginas);
  const indiceInicio = (paginaSegura - 1) * userPorPagina;
  const usuariosVisibles = usuarios.slice(
    indiceInicio,
    indiceInicio + userPorPagina,
  );

  console.log("estos son los usuarios???", usuarios);

  const {
    handleSubmit,
    register,
    reset: resetEditar,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      usuarioId: usuarioSeleccionado?.id,
      rolUser: usuarioSeleccionado?.rol,
      estatus: usuarioSeleccionado?.status,
    },
  });

  console.log(usuarioSeleccionado?.id);

  const procesarEditUser = (idUser) => {
    const userSelectEdit = usuarios.find((user) => user.id === idUser);

    if (userSelectEdit) {
      setUsuarioSeleccionado(userSelectEdit);
      setOpenDialog(true);

      resetEditar({
        usuarioId: userSelectEdit.id,
        rolUser: userSelectEdit.rol,
        estatus: userSelectEdit.status,
      });
    }
  };

  const enviarServidor = async (data) => {
    console.log("Estos son los datos que se enviar al servidor", data);

    const peticionEditUser = await fetch(
      `http://localhost:1234/usuarios/editUserFromAdmin`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const resultPeticion = await peticionEditUser.json();
    if (resultPeticion) {
      alert(resultPeticion.message); // O usar una notificación (toast)
      setOpenDialog(false);
      setRecargarDatos(!recargarDatos);
    }
  };

  useEffect(() => {
    async function getUserAll() {
      try {
        const response = await fetch(`http://localhost:1234/usuarios/user`);
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);

        const result = await response.json();
        if (result) {
          setUsuarios(result.usuarios);
          setRolesBd(result.opciones.rol);
          setEstatusBd(result.opciones.status);
        }
        console.log("Estos son los usuarios", result);
        console.log("estos son los roles.....", result.opciones.rol);
      } catch (error) {
        console.error("Error en getHabitoSeleccionado:", error);
      }
    }

    getUserAll();
  }, [recargarDatos]);

  return (
    <div className="espAdmin">
      <h2 className="tituloGestionUsuarios">Bienvenido admin!</h2>
      <dialog className="dialogEditRolAndEstatus" open={openDialog}>
        <div className="contenidoInternoDialogEditUsers">
          <h2 className="tituloEditUserFromAdmin">Actualizar Datos </h2>
          <button
            className="btnCloseDialog"
            onClick={() => setOpenDialog(false)}
          >
            X
          </button>
          <form action="" onSubmit={handleSubmit(enviarServidor)}>
            <input type="hidden" {...register("usuarioId")} />
            <label htmlFor="">Rol del Usuario</label>
            <select {...register("rolUser")} id="">
              {rolesBd?.map((rol) => (
                <option key={rol} value={rol}>
                  {rol.charAt(0).toUpperCase() + rol.slice(1)}
                </option>
              ))}
            </select>

            <label htmlFor="">Status del Usuario</label>
            <select {...register("estatus")} id="">
              {estatusBd?.map((st) => (
                <option key={st} value={st}>
                  {st.charAt(0).toUpperCase() + st.slice(1)}
                </option>
              ))}
            </select>
            <input
              className="btnEnviarDatos"
              type="submit"
              value="Actualizar"
            />
          </form>
        </div>
      </dialog>
      <table className="tabla-registro">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Estatus</th>
            <th>Editar</th>
          </tr>
        </thead>
        <tbody>
          {usuarios &&
            usuariosVisibles.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>

                <td>{user.rol}</td>
                <td>{user.status}</td>
                <td>
                  <button
                    className="btnEmogiEdit"
                    onClick={() => procesarEditUser(user.id)}
                  >
                    📝
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
        <tfoot>
          <tr>
            <td
              colSpan="10"
              style={{
                textAlign: "right",
                fontWeight: "bold",
              }}
            >
              Total de Usuarios registrados: {usuarios ? usuarios.length : 0}
            </td>
          </tr>
        </tfoot>
      </table>

      {/* Controles de paginación */}
      {usuariosVisibles.length > 0 && (
        <div className="paginacionUser">
          <button
            type="button"
            disabled={paginaSegura === 1}
            onClick={() => setPaginaActual((prev) => Math.max(1, prev - 1))}
          >
            Anterior
          </button>

          <span>
            Página {paginaSegura} de {totalPaginas} ({usuarios.length} habitos)
          </span>

          <button
            type="button"
            disabled={paginaSegura === totalPaginas}
            onClick={() =>
              setPaginaActual((prev) => Math.min(totalPaginas, prev + 1))
            }
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

export default PanelAdmin;
