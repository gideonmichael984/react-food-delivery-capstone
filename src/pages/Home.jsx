import { useState } from "react";
import Hero from "../components/Hero";
import Menu from "../components/Menu";
import Navbar from "../components/Navbar";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";
import AppPromotion from "../components/AppPromotion";
import Footer from "../components/Footer";

const Home = () => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (id) => {
    setCartItems((prev) => [...prev, { id, quantity: 1 }]);
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Rule: "one more of this food"
  const increaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  // Rule: "one less of this food"
  const decreaseQuantity = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  return (
    <>
      <Navbar cartCount={cartCount} />
      <Hero />
      <Services />
      <Menu
        cartItems={cartItems}
        onAdd={addToCart}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
      />
      <Testimonials />
      <AppPromotion />
      <Footer />
    </>
  );
};

export default Home;
