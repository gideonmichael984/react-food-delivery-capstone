import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import SocialButtons from "../components/SocialButtons";
import PasswordField from "../components/PasswordField";
import "../components/AuthForm.css";
import { validateEmail } from "../utils/validation";

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

const validate = ({ email, password, agreed }) => {
  const errors = {};

  const emailError = validateEmail(email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!password) {
    errors.password = "Please enter a password.";
  }

  if (!agreed) {
    errors.agreed = "You must agree to the Terms and Conditions.";
  }

  return errors;
};

const Signup = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!success) return;

    const timerId = setTimeout(() => navigate("/"), 3000);
    return () => clearTimeout(timerId);
  }, [success, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate({ email, password, agreed });
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setSuccess(true);
  };

  return (
    <AuthLayout title="Signup">
      <SocialButtons action="Signup" />

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            className={`form-input ${errors.email ? "has-error" : ""}`}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: "" }));
            }}
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="form-error">
              {errors.email}
            </p>
          )}
        </div>

        {/* PasswordField: pass id, label, value, onChange, and error={errors.password}.
            In onChange, update the password AND clear errors.password, like the email above. */}

        <PasswordField
          id="password"
          label="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setErrors((prev) => ({ ...prev, password: "" }));
          }}
          error={errors.password}
        />

        <div className="form-field">
          <label className="terms">
            {/* a checkbox input: type="checkbox", checked={agreed}, and an onChange (see below) */}
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                setErrors((prev) => ({ ...prev, agreed: "" }));
              }}
            />
            <span className="checkmark"></span>
            <span>
              I agree to the{" "}
              <span className="terms-link">Terms of Service</span> and{" "}
              <span className="terms-link">Privacy Policy</span>
            </span>
          </label>
          {errors.agreed && <p className="form-error">{errors.agreed}</p>}
        </div>

        {success && (
          <p className="form-success" role="status">
            Account created! Taking you to the home page...
          </p>
        )}

        <button
          type="submit"
          className="btn btn-primary auth-submit"
          disabled={success}>
          Signup
        </button>
      </form>

      <p className="auth-switch">
        Already Have An Account? <Link to="/login">Login</Link>
      </p>
    </AuthLayout>
  );
};

export default Signup;
