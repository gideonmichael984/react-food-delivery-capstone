import "./Menu.css";

const FoodCart = ({ food }) => {
  return (
    <article className="food-card">
      <img
        src={food.image}
        alt={food.name}
        loading="lazy"
        className="food-card-img"
        onError={(e) => {
          e.target.src =
            "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80";
        }}
      />
      <h3>{food.name}</h3>
      <p>{food.weight}</p>
      <p className="food-card-price">${food.price.toFixed(2)}</p>
    </article>
  );
};

export default FoodCart;
