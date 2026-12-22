import { NavLink } from "react-router-dom";
import "./footer.css";

function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="footer-container">
        {/* Left: Brand & Short Bio */}
        <div className="footer-brand">
          <h2>Portfolio.</h2>
          <p>
            Building modern, clean, and responsive web applications with React
            and JavaScript.
          </p>
        </div>

        {/* Center: Quick Navigation Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/login">Login</NavLink>
        </div>

        {/* Right: Social & Contact Info */}
        <div className="footer-social">
          <h3>Connect</h3>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="mailto:contact@example.com">Email Me</a>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
