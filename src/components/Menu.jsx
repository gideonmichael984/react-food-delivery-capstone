import { useState } from "react";
import { foods } from "../data/foods";
import FoodCard from "./FoodCard";
import "./Menu.css";

const categories = ["All", ...new Set(foods.map((food) => food.category))];

const INITIAL_COUNT = 8;
const LOAD_STEP = 4;

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredFoods =
    activeCategory === "All"
      ? foods
      : foods.filter((food) => food.category === activeCategory);

  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const visibleFoods = filteredFoods.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + LOAD_STEP);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    // set the visible count back to its starting value

    setVisibleCount(INITIAL_COUNT)
  };

  return (
    <section id="menu" className="menu">
      <div className="container">
        <p className="section-label">Our Menu</p>
        <h2 className="section-title">
          Menu That Always Makes You To Fall in Love
        </h2>

        <div className="category-bar">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${activeCategory === category ? "active" : ""}`}
              aria-pressed={activeCategory === category}
              onClick={() => handleCategoryChange(category)}>
              {category}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {visibleFoods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>

        {visibleCount < filteredFoods.length && (
          <div className="show-more">
            <button className="btn btn-outline" onClick={handleShowMore}>
              Show More
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;
