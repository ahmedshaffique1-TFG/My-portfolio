import { useNavigate } from "react-router-dom";
import "./about.css";

function About() {
  const navigate = useNavigate();

  return (
    <div className="about-container">
      <div className="about-card">
        {/* Top Tag */}
        <span className="about-badge">Who I Am</span>

        {/* Main Heading */}
        <h1>About Us</h1>

        {/* Your Exact Intro */}
        <p className="about-intro">
          Hi, I’m <span className="highlight">Ahmed Shafique</span> — a passionate
          Web Developer based in <span className="highlight">Pakistan</span>.
        </p>

        {/* Your Exact Description */}
        <p className="about-description">
          I specialize in building clean, fast, and responsive websites that
          help businesses and individuals establish a strong online presence. My
          focus is on turning ideas into functional, user-friendly web
          experiences that look great on every device.
        </p>

        {/* Key Highlights Grid */}
        <div className="about-highlights">
          <div className="highlight-box">
            <h3>Clean Code</h3>
            <p>Modern & maintainable architecture</p>
          </div>
          <div className="highlight-box">
            <h3>Fast Performance</h3>
            <p>Optimized for speed & smooth UX</p>
          </div>
          <div className="highlight-box">
            <h3>100% Responsive</h3>
            <p>Looks great on mobile, tablet & desktop</p>
          </div>
        </div>

        {/* Action Button */}
        <div className="about-actions">
          <button className="btn-contact" onClick={() => navigate("/contact")}>
            Get In Touch
          </button>
        </div>
      </div>
    </div>
  );
}

export default About;
