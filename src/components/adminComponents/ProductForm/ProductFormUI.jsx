export const ProductFormUI = ({
  product,
  errors,
  loading,
  onChange,
  onFileChange,
  onSubmit,
  title = "Agregar nuevo libro",
  submitText = "Guardar",
}) => {
  return (
    <section className="product-form-container">
      <form className="product-form" onSubmit={onSubmit}>
        <h2>{title}</h2>
        
        <button className="btn bg-primary" type="submit" disabled={loading}>
          {loading ? "Guardando..." : submitText}
        </button>

        <div>
          <label>Nombre:</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={onChange}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div>
          <label>Autor:</label>
          <input
            type="text"
            name="author"
            value={product.author}
            onChange={onChange}
          />
          {errors.author && <p className="error">{errors.author}</p>}
        </div>

        <div>
          <label>Editorial:</label>
          <input
            type="text"
            name="editorial"
            value={product.editorial}
            onChange={onChange}
          />
          {errors.editorial && <p className="error">{errors.editorial}</p>}
        </div>

        <div>
          <label>Año:</label>
          <input
            type="number"
            name="year"
            value={product.year}
            onChange={onChange}
            min="0"
          />
          {errors.year && <p className="error">{errors.year}</p>}
        </div>

        <div>
          <label>Precio:</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={onChange}
            min="0"
          />
          {errors.price && <p className="error">{errors.price}</p>}
        </div>

        <div>
          <label>Categoría:</label>
          <input
            type="text"
            name="category"
            value={product.category}
            onChange={onChange}
          />
          {errors.category && <p className="error">{errors.category}</p>}
        </div>

        <div>
          <label>Descripción:</label>
          <textarea
            name="description"
            value={product.description}
            onChange={onChange}
          />
          {errors.description && <p className="error">{errors.description}</p>}
        </div>

        <div>
          <label>Imagen:</label>
          <input type="file" accept="image/*" onChange={onFileChange} />
          {errors.file && <p className="error">{errors.file}</p>}
        </div>

        <button className="btn bg-primary" type="submit" disabled={loading}>
          {loading ? "Guardando..." : "Guardar"}
        </button>

        {errors.general && <p className="error">{errors.general}</p>}
      </form>
    </section>
  );
};