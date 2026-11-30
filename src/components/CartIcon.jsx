import { FiShoppingCart } from "react-icons/fi";

const CartIcon = ({ count }) => {
  return (
    <div className="navbar-cart">
      <FiShoppingCart />
      {count > 0 && <span>{count}</span>}
    </div>
  );
};

export default CartIcon;
