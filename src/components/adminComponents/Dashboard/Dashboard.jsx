import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";
import { useAuth } from "../../../context/AuthContext";

export const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login"); 
  };

  return (
    <div className="contenedorDashBoard">
      <div className="dashboard">
        <header className="dashboard-header">
          <h2>Panel de administración</h2>

          <div className="header-actions">
            <Link className="btn btn-secondary" to="/">
              Volver a la tienda
            </Link>
            <button className="btn bg-delete primary" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </div>
        </header>

        <section className="dashboard-actions">
          <h3>Acciones rápidas</h3>

          <div className="actions-grid">
            <Link to="/admin/products/new" className="action-card">
              ➕ Cargar
            </Link>

            <Link
              to="/admin/products"
              state={{ mode: "edit" }}
              className="action-card"
            >
              ✏️ Modificar
            </Link>

            <Link
              to="/admin/products"
              state={{ mode: "delete" }}
              className="action-card"
            >
              🗑️ Eliminar
            </Link>
          </div>
        </section>

        <section className="dashboard-help">
          <h3>Ayuda</h3>
          <p>Desde este panel podés gestionar los productos de la tienda.</p>
        </section>
      </div>
    </div>
  );
};