import "./Card.css";
import { useNavigate } from "react-router-dom";
const Card = ({ item, addToCart, increaseQty, decreaseQty, Cart }) => {
  const cartItem = Cart.find((c) => c.id === item.id);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <div className="card">

      <img src={item.image} alt={item.name} />

      <h3>{item.name}</h3>
      <p>{item.category}</p>

      <span>{item.price} EGP</span>

      <button
        className="add-btn"
        onClick={() => addToCart(item)}
      >
        Add to Cart 🛒
      </button>

      <div className="qty">
        <button onClick={() => decreaseQty(item.id)}>-</button>
        <span>{qty}</span>
        <button onClick={() => increaseQty(item.id)}>+</button>
      </div>

    </div>
  );
};

export default Card;