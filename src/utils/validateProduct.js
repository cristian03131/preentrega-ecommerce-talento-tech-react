export const validateProduct = (product) => {
  const errors = {};
  const currentYear = new Date().getFullYear();

  if (!product.name?.trim()) {
    errors.name = "El nombre es obligatorio";
  }

  if (!product.author?.trim()) {
    errors.author = "El autor es obligatorio";
  }

  if (!product.editorial?.trim()) {
    errors.editorial = "La editorial es obligatoria";
  }

  const numericYear = Number(product.year);
  if (!product.year || Number.isNaN(numericYear) || numericYear < 1000 || numericYear > currentYear + 1) {
    errors.year = `Ingresá un año válido (entre 1000 y ${currentYear + 1})`;
  }

  if (!product.price || Number(product.price) <= 0) {
    errors.price = "El precio debe ser mayor que 0";
  }

  if (!product.description?.trim()) {
    errors.description = "La descripción es obligatoria";
  }

  if (!product.category?.trim()) {
    errors.category = "La categoría es obligatoria";
  }

  if (!product.file) {
    errors.file = "Debes seleccionar una imagen";
  }

  return errors;
};