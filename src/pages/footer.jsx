import React from "react";
import { Link } from "react-router-dom";
import "../assets/css/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-section">
          <h2>Health Care</h2>
          <p>
            Your trusted partner in healthcare. Compassionate service and
            expert care for a healthier life.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/booking">Booking</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: bdsagorkumar8@gmail.com</p>
          <p>Phone: +880 1319105280</p>
          <p>Address: Baroghoriya, Chapai, Rajshahi</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Health Care | Designed by{" "}
          <span className="author">Sagor Kumar</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
