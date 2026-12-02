import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import "./AuthForm.css";

const SocialButtons = ({ action }) => {
  const [message, setMessage] = useState("");

  const handleClick = (provider) => {
    setMessage(
      `${provider} ${action.toLowerCase()} isn't available in this frontend demo. Please use your email below.`
    );
  };

  return (
    <div className="social">
      <div className="social-buttons">
        <button type="button" className="social-btn" onClick={() => handleClick("Google")}>
          <FcGoogle aria-hidden="true" />
          {action} with Google
        </button>

        <button type="button" className="social-btn" onClick={() => handleClick("Facebook")}>
          <FaFacebook aria-hidden="true" />
          {action} with Facebook
        </button>
      </div>

      {message && (
        <p className="social-message" role="status">
          {message}
        </p>
      )}

      <p className="divider">Or Use Your Email</p>
    </div>
  );
};

export default SocialButtons;