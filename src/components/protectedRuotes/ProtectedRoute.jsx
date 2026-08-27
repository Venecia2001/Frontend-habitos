import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ user, loading, rolesPermitidos }) => {
  if (loading) return <div>Cargando...</div>;

  // 1. Primer filtro: Si no está logueado, al login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 2. Segundo filtro: Si el rol del usuario no está en la lista de permitidos
  if (rolesPermitidos && !rolesPermitidos.includes(user.rol)) {
    // Redirige a una página de acceso denegado o al panel base del usuario común
    return <Navigate to="/protected" replace />;
  }

  // Si pasa ambos filtros, renderiza el componente hijo
  return <Outlet />;
};

export default ProtectedRoute;
