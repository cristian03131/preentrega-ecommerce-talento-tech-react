import { Link, useLocation, useParams } from "react-router-dom";
import "./ProductSuccess.css";

export const ProductSuccess = () => {
  const { id } = useParams();
  const location = useLocation();

  const mode = location.state?.mode || "create";
  const productName = location.state?.productName;

  const contentByMode = {
    edit: {
      title: "Producto modificado con éxito",
      description:
        "Los cambios del producto se guardaron correctamente. Podés volver al listado haciendo click en el botón.",
      buttonText: "Volver al listado",
      to: "/admin/products",
    },
    delete: {
      title: "Producto eliminado con éxito",
      description:
        "El producto fue eliminado del catálogo. Podés volver al listado haciendo click en el botón.",
      buttonText: "Volver al listado",
      to: "/admin/products",
    },
    create: {
      title: "Producto cargado con éxito",
      description: "Podés cargar otro haciendo click en el botón.",
      buttonText: "Cargar otro producto",
      to: "/admin/products/new",
    },
  };

  const current = contentByMode[mode] || contentByMode.create;

  return (
    <section className="success-page">
      <div className="success-icon"></div>

      <h2>{current.title}</h2>

      {productName && <p>Producto: {productName}</p>}
      {id && <p>ID de producto: {id}</p>}

      <p>{current.description}</p>

      <div className="success-actions">
        <Link className="btn bg-success primary" to={current.to}>
          {current.buttonText}
        </Link>

        {mode === "create" ? (
          <Link className="btn btn-secondary" to="/admin/products">
            Volver al listado
          </Link>
        ) : (
          <Link className="btn btn-secondary" to="/admin/dashboard">
            Volver al panel
          </Link>
        )}
      </div>
    </section>
  );
};