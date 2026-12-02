import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import SocialButtons from "../components/SocialButtons";
import PasswordField from "../components/PasswordField";
import { validateEmail } from "../utils/validation";
import "../components/AuthForm.css";

const validate = ({ email, password }) => {
  const errors = {};

  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;

  if (!password) {
    errors.password = "Please enter your password.";
  }

  return errors;
};

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [showForgotMessage, setShowForgotMessage] = useState(false);

  useEffect(() => {
    if (!success) return;

    const timerId = setTimeout(() => navigate("/"), 3000);
    return () => clearTimeout(timerId);
  }, [success, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate({ email, password });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSuccess(true);
  };

  return (
    <AuthLayout title="Login">
      <SocialButtons action="Signin" />

      <form onSubmit={handleSubmit} noValidate>
       
        <div className="form-field">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            className={`form-input ${errors.email ? "has-error" : ""}`}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prevErrors) => ({ ...prevErrors, email: "" }));
            }}
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && <p className="error-message">{errors.email}</p>}
        </div>

        <PasswordField
          id="password"
          label="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setErrors((prevErrors) => ({ ...prevErrors, password: "" }));
          }}
          error={errors.password}
        />

        <div className="auth-options">
          <label className="terms">
            {/* checkbox: checked={rememberMe}, onChange sets rememberMe from e.target.checked */}
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Keep me logged in
          </label>

          <button
            type="button"
            className="link-button"
            onClick={() => setShowForgotMessage(true)}>
            Forgot Password?
          </button>
        </div>

        {showForgotMessage && (
          <p className="forgot-message" role="status">
            Password recovery isn't available in this frontend version.
          </p>
        )}

        {success && (
          <p className="form-success" role="status">
            Login successful! Taking you to the home page...
          </p>
        )}

        <button
          type="submit"
          className="btn btn-primary auth-submit"
          disabled={success}>
          Log In
        </button>
      </form>

      <p className="auth-switch">
        Don't Have An Account? <Link to="/signup">Signup</Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
