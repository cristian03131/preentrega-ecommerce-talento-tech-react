import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductFormUI } from "./ProductFormUI";
import { validateProduct } from "../../../utils/validateProduct";
import { uploadImage } from "../../../services/uploadImage";
import { createProduct, getProducts } from "../../../services/productsService";
import "./ProductFormContainer.css";

const INITIAL_PRODUCT = {
  name: "",
  author: "",
  editorial: "",
  year: "",
  price: "",
  category: "",
  description: "",
};

const normalizeText = (value = "") => value.trim().toLowerCase();

export const ProductFormContainer = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [product, setProduct] = useState(INITIAL_PRODUCT);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0] || null;
    setFile(selectedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // modificamos los estados para el "loading mientras se procesa"
    setErrors({});
    setLoading(true);

    // validar inputs
    const newErrors = validateProduct({ ...product, file });
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      // verificar si ya existe un libro con el mismo nombre y autor
      const existingProducts = await getProducts();
      const targetName = normalizeText(product.name);
      const targetAuthor = normalizeText(product.author);

      const isDuplicate = existingProducts.some(
        (item) =>
          normalizeText(item.name) === targetName &&
          normalizeText(item.author) === targetAuthor
      );

      if (isDuplicate) {
        setErrors({
          general: "Ya existe un libro registrado con ese nombre y autor.",
        });
        setLoading(false);
        return;
      }

      // subir la imagen
      const imageUrl = await uploadImage(file);

      // armar la estructura del producto
      const productData = {
        ...product,
        name: product.name.trim(),
        author: product.author.trim(),
        editorial: product.editorial.trim(),
        year: Number(product.year),
        price: Number(product.price),
        image: imageUrl,
      };

      // alta
      const id = await createProduct(productData);

      // vaciar formulario
      setProduct(INITIAL_PRODUCT);
      setFile(null);

      // navegar a la pagina de exito
      navigate(`/admin/products/success/${id}`, { replace: true });
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProductFormUI
      product={product}
      errors={errors}
      loading={loading}
      onChange={handleChange}
      onFileChange={handleFileChange}
      onSubmit={handleSubmit}
      onBackPanel={() => navigate("/admin/dashboard")}
    />
  );
};