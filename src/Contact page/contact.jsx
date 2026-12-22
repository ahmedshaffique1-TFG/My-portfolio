import { useState } from "react";
import toast from "react-hot-toast";
import "./contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent! We’ll get back to you within 24 hours.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-container">
      <div className="contact-wrapper">
        {/* Left Side: Intro & Direct Contact Info */}
        <div className="contact-info-section">
          <span className="contact-badge">Get In Touch</span>
          <h1>Contact Me</h1>
          <p className="contact-lead">
            Have a project in mind, a question, or just want to say hello? We will
            love to hear from you!
          </p>
          <p className="contact-subtext">
            Whether you need a brand-new website, want to redesign an existing
            one, or are looking for a developer to join your team, feel free to
            reach out. Contact us directly—We’ll get back to you within 24
            hours.
          </p>

          <div className="direct-info-card">
            <h3>Direct Contact Info</h3>

            <div className="info-item">
              <span className="info-label">Email:</span>
              <a href="mailto:asdf@gmail.com" className="info-value">
                asdf@gmail.com
              </a>
            </div>

            <div className="info-item">
              <span className="info-label">Phone / WhatsApp:</span>
              <a href="tel:0345678910" className="info-value">
                0345678910
              </a>
            </div>

            <div className="info-item">
              <span className="info-label">Location:</span>
              <span className="info-value">Pakistan</span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Message Form */}
        <div className="contact-form-section">
          <h2>Send a Message</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name..."
            />

            <label htmlFor="email">Your Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email..."
            />

            <label htmlFor="message">Message</label>
            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Tell me about your project..."
            ></textarea>

            <button type="submit" className="btn-send">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
