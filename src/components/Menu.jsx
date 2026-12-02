import { useState } from "react";
import { foods } from "../data/foods.js";
import FoodCard from "./FoodCard";
import "./Menu.css";
import {
  FaBorderAll,
  FaCookieBite,
  FaDrumstickBite,
  FaHamburger,
  FaPizzaSlice,
  FaUtensils,
} from "react-icons/fa";
import { FiSliders } from "react-icons/fi";

const categories = ["All", ...new Set(foods.map((food) => food.category))];
const categoryIcons = {
  All: FaBorderAll,
  Burger: FaHamburger,
  "Pizza & Pasta": FaPizzaSlice,
  Chicken: FaDrumstickBite,
  "Rice & Grill": FaUtensils,
  Snacks: FaCookieBite,
};

const INITIAL_COUNT = 8;
const LOAD_STEP = 4;

const Menu = ({ cartItems, onAdd, onIncrease, onDecrease }) => {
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

    setVisibleCount(INITIAL_COUNT);
  };

  return (
    <section id="menu" className="menu">
      <div className="container">
        <p className="section-label">Our Menu</p>
        <h2 className="section-title">
          Menu That Always Makes You To Fall in Love
        </h2>

        <div className="category-bar">
          <span className="category-filter-icon" aria-hidden="true">
            <FiSliders />
          </span>

          {categories.map((category) => {
            const Icon = categoryIcons[category] || FaUtensils;

            return (
              <button
                key={category}
                className={`category-btn ${activeCategory === category ? "active" : ""}`}
                aria-pressed={activeCategory === category}
                onClick={() => handleCategoryChange(category)}>
                <Icon aria-hidden="true" />
                {category}
              </button>
            );
          })}
        </div>

        <div className="menu-grid">
          {visibleFoods.map((food) => {
            const cartItem = cartItems.find((item) => item.id === food.id);
            const quantity = cartItem ? cartItem.quantity : 0;

            return (
              <FoodCard
                key={food.id}
                food={food}
                quantity={quantity}
                onAdd={onAdd}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
              />
            );
          })}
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
