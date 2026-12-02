import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import authImage from "../assets/images/authimage.png";
import "./AuthLayout.css";

const AuthLayout = ({ title, children }) => {
  return (
    <main className="auth-page">
      <div className="auth-image">
        <img src={authImage} alt="" />
        <Link to="/" className="auth-back">
          <FiArrowLeft aria-hidden="true" /> Back
        </Link>
      </div>

      <div className="auth-panel">
        <div className="auth-box">
          <h1 className="auth-title">{title}</h1>
          {children}
        </div>
      </div>
    </main>
  );
};

export default AuthLayout;