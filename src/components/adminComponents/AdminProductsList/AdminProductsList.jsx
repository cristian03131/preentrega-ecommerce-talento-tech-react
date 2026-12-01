import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { deleteProduct, getProducts } from "../../../services/productsService";
import "./AdminProductsList.css";

export const AdminProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const mode = location.state?.mode || "all"; // "edit" | "delete" | "all"
  const canEdit = mode === "edit" || mode === "all";
  const canDelete = mode === "delete" || mode === "all";

  const headingText =
    mode === "edit"
      ? "Seleccioná un libro para modificar"
      : mode === "delete"
      ? "Seleccioná un libro para eliminar"
      : "Gestionar libros";

  useEffect(() => {
    let isMounted = true;

    const loadProducts = async () => {
      try {
        setError(null);
        const data = await getProducts();
        if (isMounted) {
          setProducts(data);
        }
      } catch (err) {
        if (isMounted) {
          console.error("Error en fetchProducts:", err);
          setError(err?.message || "No se pudieron cargar los productos.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(
      `¿Seguro que querés eliminar "${name}" de forma permanente?`
    );
    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError(null);
      await deleteProduct(id);

      navigate(`/admin/products/success/${id}`, {
        state: {
          mode: "delete",
          productName: name,
        },
      });
    } catch (err) {
      console.error("Error al eliminar producto:", err);
      setError("Ocurrió un error al eliminar el producto.");
      setDeletingId(null);
    }
  };

  if (loading) {
    return <p>Cargando libros...</p>;
  }

  return (
    <section className="admin-products">
      <div className="admin-products-header">
        <h2>{headingText}</h2>

        <div className="admin-product-actions">
          <Link className="btn btn-secondary" to="/admin/dashboard">
            ← Volver al panel
          </Link>

          {mode === "all" && (
            <Link className="btn btn-primary" to="/admin/products/new">
              + Nuevo libro
            </Link>
          )}
        </div>
      </div>

      {error && <p className="error">{error}</p>}

      {products.length === 0 ? (
        <p>No hay libros cargados en el catálogo.</p>
      ) : (
        <div className="admin-products-list">
          {products.map((product) => {
            const metaParts = [product.editorial, product.year].filter(Boolean);

            return (
              <article key={product.id} className="admin-product-item">
                <div className="admin-product-info">
                  <strong>{product.name}</strong>
                  {product.author && <span> — {product.author}</span>}
                  {metaParts.length > 0 && (
                    <span> ({metaParts.join(", ")})</span>
                  )}
                  <div>Precio: ${product.price}</div>
                </div>

                <div className="admin-product-actions">
                  {canEdit && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() =>
                        navigate(`/admin/products/edit/${product.id}`)
                      }
                      disabled={deletingId === product.id}
                    >
                      ✏️ Modificar
                    </button>
                  )}

                  {canDelete && (
                    <button
                      type="button"
                      className="btn bg-delete"
                      onClick={() => handleDelete(product.id, product.name)}
                      disabled={deletingId === product.id}
                    >
                      {deletingId === product.id
                        ? "Eliminando..."
                        : "🗑️ Eliminar"}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};