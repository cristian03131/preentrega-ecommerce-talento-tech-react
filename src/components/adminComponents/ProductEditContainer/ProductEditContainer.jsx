import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getProductById,
  updateProduct,
} from "../../../services/productsService";
import { uploadImage } from "../../../services/uploadImage";
import { validateProduct } from "../../../utils/validateProduct";
import { ProductFormUI } from "../ProductForm/ProductFormUI";
import "./ProductEditContainer.css";

export const ProductEditContainer = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    author: "",
    editorial: "",
    year: "",
    image: "",
  });
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchProduct = async () => {
      try {
        setServerError(null);
        setNotFound(false);
        const data = await getProductById(id);

        if (!isMounted) return;

        if (!data) {
          setNotFound(true);
          setServerError("No se encontró el libro solicitado.");
          return;
        }

        setProduct({
          name: data.name ?? "",
          price: data.price ?? "",
          category: data.category ?? "",
          description: data.description ?? "",
          author: data.author ?? "",
          editorial: data.editorial ?? "",
          year: data.year ?? "",
          image: data.image ?? "",
        });
      } catch (err) {
        if (isMounted) {
          console.error("Error al cargar el libro:", err);
          setServerError("No se pudieron cargar los datos del libro.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validateProduct({ ...product, file }, { isEdit: true });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      setSubmitting(true);

      let imageUrl = product.image;
      if (file) {
        imageUrl = await uploadImage(file);
      }

      await updateProduct(id, {
        ...product,
        name: product.name.trim(),
        author: product.author.trim(),
        editorial: product.editorial.trim(),
        category: product.category.trim(),
        description: product.description.trim(),
        price: Number(product.price),
        year: product.year ? Number(product.year) : "",
        image: imageUrl,
      });

      navigate("/admin/products");
    } catch (err) {
      console.error("Error al actualizar el libro:", err);
      setServerError(err.message || "No se pudieron guardar los cambios.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Cargando datos del libro...</p>;

  return (
    <section className="product-edit-container">
      <div className="product-edit-header">
        <h2>Editar libro</h2>
        <Link className="btn btn-secondary" to="/admin/products">
          Volver al listado
        </Link>
      </div>

      {serverError && <p className="error">{serverError}</p>}

      {!notFound && (
        <ProductFormUI
          product={product}
          errors={errors}
          loading={submitting}
          onChange={handleChange}
          onFileChange={handleFileChange}
          onSubmit={handleSubmit}
        />
      )}
    </section>
  );
};