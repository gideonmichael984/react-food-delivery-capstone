import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import "./AuthForm.css";

const PasswordField = ({ id, label, value, onChange, error }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="form-field">
      <label htmlFor={id} className="form-label">
        {label}
      </label>

      <div className="password-wrapper">
        <input
          id={id}
          type={showPassword ? "text" : "password"}
          className={`form-input ${error ? "has-error" : ""}`}
          value={value}
          onChange={onChange}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <button
          type="button"
          className="password-toggle"
          aria-label={showPassword ? "Hide password" : "Show password"}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FiEyeOff /> : <FiEye />}
        </button>
      </div>

      {error && (
        <p id={`${id}-error`} className="form-error">
          {error}
        </p>
      )}
    </div>
  );
};

export default PasswordField;