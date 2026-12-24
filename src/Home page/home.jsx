import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";
import logo from '../assets/IMG-20261124-WA0056.jpg';
function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Check karein ke localStorage mein user data hai ya nahi
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <div className="portfolio-container">
  

      {/* Hero Section */}
      <main className="hero-section">
        <div className="hero-content">
          <span className="badge">Available for Freelance Work</span>
           <img src={logo}  className="Profile-Pic" alt="Portfolio logo" />
          <h1>
            Hi, I'm Ahmed Shafique
          </h1>
          <h2>Frontend & React Developer</h2>
          <p>
            I build modern, responsive, and user-friendly web applications using
            React, JavaScript, and clean CSS. Let's turn your ideas into reality.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => navigate("/projects")}>
              View My Work
            </button>
            {!user && (
              <button className="btn-secondary" onClick={() => navigate("/login")}>
                Register / Login
              </button>
            )}
          </div>
        </div>
      </main>

      {/* Skills Section */}
      <section className="skills-section">
        <h3>My Core Skills</h3>
        <div className="skills-grid">
          <div className="skill-card">HTML5 & CSS3</div>
          <div className="skill-card">JavaScript (ES6+)</div>
          <div className="skill-card">React.js</div>
          <div className="skill-card">Responsive Design</div>
        </div>
      </section>
    </div>
  );
}

export default Home;
