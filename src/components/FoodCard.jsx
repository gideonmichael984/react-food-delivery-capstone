import { FiShoppingCart, FiPlus, FiMinus } from "react-icons/fi";
import "./Menu.css";

const FoodCard = ({ food, quantity, onAdd, onIncrease, onDecrease }) => {
  return (
    <article className={`food-card ${quantity > 0 ? "in-cart" : ""}`}>
      <img
        src={food.image}
        alt={food.name}
        className="food-card-img"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/images/food.png"; // fallback image
        }}
      />
      <h3>{food.name}</h3>
      <p>{food.weight}</p>
      <p>${food.price.toFixed(2)}</p>

      {quantity === 0 ? (
        <button className="btn btn-primary" onClick={() => onAdd(food.id)}>
          <FiShoppingCart /> Add to Cart
        </button>
      ) : (
        <div className="qty-controls">
          <button
            aria-label="Decrease quantity"
            onClick={() => onDecrease(food.id)}>
            <FiMinus />
          </button>
          <span>{quantity}</span>
          <button
            aria-label="Increase quantity"
            onClick={() => onIncrease(food.id)}>
            <FiPlus />
          </button>
        </div>
      )}
    </article>
  );
};

export default FoodCard;
