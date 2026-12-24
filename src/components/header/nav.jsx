import { useEffect, useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import "./nav.css";
import toast from "react-hot-toast";
import logo from '../../assets/IMG-20261124-WA0056.jpg';

function NavBar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation(); // Route change hone par Navbar update karne ke liye

  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user"));
    setUser(localUser);
  }, [location]); // Jab bhi page change ho, localStorage dobara check karega

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
     toast.success("Logout successful!");
    navigate("/login");
  };

  return (
    <header className="navbar-header">
      <div className="favicon-div" onClick={() => navigate("/")}>
        <img src={logo}  className="react-logo" alt="Portfolio logo" />
        <h1>Portfolio</h1>
      </div>

      <nav className="navigation-div">
        <NavLink to="/" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          Home
        </NavLink>

        <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          About
        </NavLink>

        <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          Contact
        </NavLink>

        {user ? (
          <button className="btn-logout" onClick={logout}>
            Logout
          </button>
        ) : (
          <NavLink to="/login" className="btn-login">
            Login
          </NavLink>
        )}
      </nav>
    </header>
  );
}

export default NavBar;
