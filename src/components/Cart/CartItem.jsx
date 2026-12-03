import { useCart } from "../../context/CartContext";
import { resolveImageUrl } from "../../utils/resolveImageUrl";
import "./Cart.css";

export const CartItem = ({ item }) => {
  const { removeItem } = useCart();
  const imageUrl = resolveImageUrl(item.image);

  return (
    <div className="cart-item">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={item.name}
          className="cart-item-image"
        />
      ) : (
        <div className="cart-item-image">Sin imagen</div>
      )}
      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p>Autor: {item.author}</p>
        <p className="cart-item-price">Precio: ${item.price}</p>
      </div>
      <button
        className="btn bg-delete primary"
        onClick={() => removeItem(item.id)}
      >
        Eliminar
      </button>
    </div>
  );
};