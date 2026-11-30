import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deleteProduct, getProducts } from "../../../services/productsService";

export const AdminProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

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
      setProducts((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Error al eliminar producto:", err);
      setError("Ocurrió un error al eliminar el producto.");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <p>Cargando libros...</p>;
  }

  return (
    <section className="admin-products">
      <div className="admin-products-header">
        <h2>Gestionar libros</h2>
        <Link className="btn btn-primary" to="/admin/products/new">
          + Nuevo libro
        </Link>
      </div>

      {error && <p className="error">{error}</p>}

      {products.length === 0 ? (
        <p>No hay libros cargados en el catálogo.</p>
      ) : (
        <div className="admin-products-list">
          {products.map((product) => (
            <article key={product.id} className="admin-product-item">
              <div className="admin-product-info">
                <strong>{product.name}</strong>
                {product.author && <span> — {product.author}</span>}
                {product.editorial && <span> ({product.editorial}</span>}
                {product.year ? (
                  <span>, {product.year})</span>
                ) : (
                  product.editorial && <span>)</span>
                )}
                <div>Precio: ${product.price}</div>
              </div>

              <div className="admin-product-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate(`/admin/products/edit/${product.id}`)}
                  disabled={deletingId === product.id}
                >
                  ✏️ Modificar
                </button>

                <button
                  type="button"
                  className="btn bg-delete"
                  onClick={() => handleDelete(product.id, product.name)}
                  disabled={deletingId === product.id}
                >
                  {deletingId === product.id ? "Eliminando..." : "🗑️ Eliminar"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};