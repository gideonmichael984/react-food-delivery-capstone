import { foods } from "../data/foods";
import FoodCart from "./FoodCard";
import "./Menu.css";

const Menu = () => {
  return (
    <section id="menu" className="menu">
      <div className="container">
        <p className="section-label">Our Menu</p>
        <h2 className="section-title">Menu That Always Makes You To Fall in Love</h2>

        <div className="menu-grid">
          {foods.map((food) => (
            <FoodCart key={food.id} food={food} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
