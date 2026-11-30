import "./AppPromotion.css";
import phoneImg from "../assets/images/phone.png";
import { FaApple, FaGooglePlay } from "react-icons/fa";

const AppPromotion = () => {
  return (
    <section className="app-promo">
      <div className="container app-promo-inner">
        <div className="app-promo-image">
          <img
            src={phoneImg}
            alt="The food delivry app on a phone"
            loading="lazy"
          />
        </div>
        <div className="app-promo-content">
          <p className="app-promo-label">Download our app</p>
          <h2 className="app-promo-title">
            Get The Groceries App Order More Easily
          </h2>
          <p className="app-promo-text">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt ad
            ducimus deleniti officiis perferendis tenetur veniam minus enim
            eveniet. 
          </p>
          <div className="store-buttons">
            <a
              href="https://play.google.com"
              className="store-btn"
              target="_blank"
              rel="noopener noreferrer">
              <FaGooglePlay aria-hidden="true" />
              <span className="store-text">
                <small>GET IT ON</small>
                Google Play
              </span>
            </a>

            <a
              href="https://apps.apple.com"
              className="store-btn"
              target="_blank"
              rel="noopener noreferrer">
              <FaApple aria-hidden="true" />
              <span className="store-text">
                <small>Download on the</small>
                Apple Store
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppPromotion;
