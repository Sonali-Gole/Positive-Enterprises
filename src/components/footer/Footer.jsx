import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import wht from "../../assets/images/footer/wht.png";
import call from "../../assets/images/footer/call.png";
import whatsapp from "../../assets/images/footer/whatsapp.png";
import slogo from "../../assets/images/logo/slogo.png";

const Footer = () => {
  return (
    <>
      {/* Top CTA */}
      <div className="footer-cta">
        <div className="cta-text">
          <h2>Let’s Build Global Partnerships</h2>
          <p>
            Exporting premium spices, textiles, and fresh produce with global
            quality standards.
          </p>
        </div>
        <Link to="/contact" className="cta-btn">
          Get in Touch
        </Link>
      </div>

      {/* Main Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            <img src={slogo} alt="" />
          </div>
          {/* Brand */}
          <div className="footer-col brand">
            <h3>POSITIVE ENTERPRISES</h3>
            <p>
              We’re Providing Everyday <br />
              <strong>Fresh and Quality Products.</strong>
            </p>

            <div className="socials">
              <a href="https://www.instagram.com/sharadpawar5579/">
                {" "}
                <img src={whatsapp} alt="" />
              </a>
              <a href="https://www.linkedin.com/in/sharad-pawar-123456789">
                in
              </a>
              <a href="https://www.facebook.com/sharad.pawar.123">f</a>
            </div>
          </div>

          {/* Explore */}
          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              {/* <li><Link to="/gallery">Gallery</Link></li> */}
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <p>
              Plot no 19, Gat no 321,
              <br /> Mule Nagari, Taroda BK, Nanded, Maharashtra ,<br /> PIN -
              431605,
              <br />
              India.
            </p>
            <p>+91 8879774577</p>
            <a style={{color:"black"}} href="mailto:sharad_pawar160@gmail.com">sharad_pawar160@gmail.com</a>
          </div>

          {/* Gallery */}
          <div className="footer-col">
            <h4>Gallery</h4>
            <div className="gallery">
              <img
                src="https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"
                alt=""
              />
              <img
                src="https://images.unsplash.com/photo-1506806732259-39c2d0268443"
                alt=""
              />
              <img
                src="https://i.pinimg.com/736x/59/8d/57/598d5788bc14dd196360684498692341.jpg"
                alt=""
              />
              <img
                src="https://images.unsplash.com/photo-1508747703725-719777637510"
                alt=""
              />
              <img
                src="https://i.pinimg.com/1200x/a5/4b/f4/a54bf49aa7c7ce945de00d47197cd333.jpg"
                alt=""
              />
              <img
                src="https://i.pinimg.com/736x/a1/54/54/a154542c5cd1684b2c3e0f270e4ceb73.jpg"
                alt=""
              />
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © POSITIVE ENTERPRISES 2025 , All Right Reserved
        </div>
      </footer>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918879774577"
        className="whatsapp-float"
        target="_blank"
        rel="noreferrer"
      >
        <img src={wht} alt="footer" />
      </a>

      <a href="tel:+918879774577" 
      className="call-float">
        <img src={call} alt="Call" />
      </a>
    </>
  );
};

export default Footer;
