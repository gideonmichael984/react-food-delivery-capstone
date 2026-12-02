import { useEffect, useState } from "react";
import "./Footer.css";
import { FiArrowRight } from "react-icons/fi";

const companyLinks = [
  { label: "About Us", href: "#home" },
  { label: "Blog", href: "#testimonials" },
  { label: "All Products", href: "#menu" },
  { label: "Locations Map", href: "#contact" },
];

const serviceLinks = [
  { label: "Order Tracking", href: "#services" },
  { label: "Wish List", href: "#menu" },
  { label: "My Account", href: "#home" },
  { label: "Terms & Conditions", href: "#contact" },
];

const MESSAGE_DURATION = 4000;

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // validation goes here (Step 4)
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setStatus({ type: "error", text: "Please enter your email address." });
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      setStatus({ type: "error", text: "Please enter a valid email adress" });
    } else {
      setStatus({ type: "success", text: "  Thanks for suscribing!" });
      setEmail("");
    }
  };
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setStatus(null);
  };

  useEffect(() => {
    if (status?.type !== "success") return;

    const timerId = setTimeout(() => {
      setStatus(null);
    }, MESSAGE_DURATION);

    return () => clearTimeout(timerId);
  }, [status]);
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              F<span>OO</span>D
            </a>
            <p className="footer-description">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Inventore cumque, possimus eius provident exercitationem ipsam
            </p>
          </div>

          <nav aria-label="Company">
            <h3 className="footer-heading">Company</h3>
            <ul className="footer-links">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* the Services column: the same shape, with serviceLinks */}
          <nav aria-label="Services">
            <h3 className="footer-heading">Services</h3>
            <ul className="footer-links">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact">
            <h3 className="footer-heading">Get in Touch</h3>
            {/* contact info (Step 3) */}

            <address className="footer-address">
              <p>12 Market Road, Port Harcourt</p>
              <p>+234 800 000 0000</p>
              <p>hello@food.com</p>
            </address>
            <p className="footer-text">
              Subscribe to our weekly newsletter and receive updates via email.
            </p>

            <form
              className="newsletter-form"
              onSubmit={handleSubmit}
              noValidate>
              <input
                type="email"
                placeholder="Enter your email address"
                aria-label="Email address"
                value={email}
                onChange={handleEmailChange}
              />
              <button type="submit" aria-label="Subscribe">
                <FiArrowRight />
              </button>
            </form>

            {status && (
              <p className={`newsletter-message ${status.type}`} role="status">
                {status.text}
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          {/* copyright and the Terms / Privacy links (Step 5) */}
          <p>© {new Date().getFullYear()} Food. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#contact">Terms & Condition</a>
            <a href="#contact">Privacy & Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
