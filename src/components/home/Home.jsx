import React, { useState, useEffect } from "react";
import "./Homes.css";


import hagro from "../../assets/images/agro/hagro.png";
import statinary from "../../assets/images/stationary/statinary.png";
import hstationary from "../../assets/images/stationary/hstationary.png";
import hmachine from "../../assets/images/machinery/hmachine.png";
import machine from "../../assets/images/machinery/machine.png";
import htshirt from "../../assets/images/textiles/htshirt.png";
import htshirts from "../../assets/images/textiles/htshirts.png";


// Import all hero images
import heroimg from "../../assets/images/heroimage/heroimg.png";
import heroimg2 from "../../assets/images/heroimage/heroimg2.png";
import heroimg3 from "../../assets/images/heroimage/heroimg3.png";
import heroimg4 from "../../assets/images/heroimage/heroimg4.png";

import h1 from "../../assets/images/header/h1.png";
import h2 from "../../assets/images/header/h2.png";
import h3 from "../../assets/images/header/h3.png";
import h4 from "../../assets/images/header/h4.png";

import { Link } from "react-router-dom";





const heroImages = [heroimg, heroimg2, heroimg3 , heroimg4];

const HomePage = () => {
  const [current, setCurrent] = useState(0);

  // Image slider effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 3000); // change every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      <header className="hero-section">
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`hero-image ${index === current ? "active" : ""}`}
            style={{ backgroundImage: `url(${img})` }}
          ></div>
        ))}

          

        <div className="hero-content">
          <h1 className="company-title"> WELCOME TO POSITIVE ENTERPRISES</h1>
          <p className="company-subtitle">
            Your Trusted Partner In Agro Products
            , Stationary , Machinery & Texttiles Export From India To The World.
          </p>
          {/* <button className="cta-button">Explore Products</button> */}
        </div>
      </header>



          {/* TOP FEATURES STRIP */}
<section className="top-features  mt-5">
  <div className="top-feature-card">
    <img src={h1} alt="agro" />
   
    <div className="top-feature-text  ">
    <h4>Certified Quality</h4>
    <p>Trusted Quality</p>
  </div>

  </div>

  <div className="top-feature-card">
     <img src={h2} alt="agro" />
    <div className="top-feature-text">
      <h4>Secure Trade</h4>
    <p>Safe & transparent deals</p>
    </div>
  </div>

  <div className="top-feature-card">
      <img src={h3} alt="agro" />
    <div className="top-feature-text">
      <h4>Global Shipping</h4>
    <p>Worldwide delivery network</p>
    </div>
  </div>

  <div className="top-feature-card">
      <img src={h4} alt="agro" />
   <div className="top-feature-text">
     <h4>Custom Packaging</h4>
    <p>Tailored export solutions</p>
   </div>
  </div>
</section>



{/* 👉👉 इथे Agro Export Section add कर 👇👇 */}

<section className="agro-export">
  <div className="agro-container">

    {/* LEFT IMAGE */}
    <div className="agro-image">
      <img src={heroimg} alt="Agro Export" />
      {/* <div className="agro-badge">
        Verified at Source.<br />Guaranteed for You.
      </div> */}
    </div>

    {/* RIGHT CONTENT */}
    <div className="agro-content">
      <span className="agro-tagline">From India to the World</span>

      <h2>Trusted Export Solutions</h2>

      <div className="agro-points">
        <span>✔ Trusted Quality</span>
        <span>✔ Global Reach</span>
      </div>

      <p className="agro-highlight">
        Delivering premium Agro Products and fresh produce with assured
        quality and global standards.
      </p>

      <p className="agro-desc">
        At Positive Enterprises, we specialize in delivering premium agro
        products that meet international standards. With a focus on quality,
        authenticity, and reliability, we bring India’s finest products to
        markets worldwide.
      </p>

      <Link to="/about" className="agro-btn">
  Discover more
</Link>

    </div>

  </div>
</section>



{/* ================= STATIONARY EXPORT SECTION ================= */}
<section className="agro-export">
  <div className="agro-container">

    {/* LEFT IMAGE */}
    <div className="agro-image">
      <img src={statinary} alt="Stationary Export" />

      {/* <div className="agro-badge">
        Premium Stationary.<br />Delivered Globally.
      </div> */}
    </div>

    {/* RIGHT CONTENT */}
    <div className="agro-content">
      <span className="agro-tagline">From India to the World</span>

      <h2>Reliable Stationary Supplies</h2>

      <div className="agro-points">
        <span>✔ Office & School Use</span>
        <span>✔ Bulk Supply</span>
      </div>

      <p className="agro-highlight">
        Supplying high-quality stationery products with consistency,
        durability, and global compliance.
      </p>

      <p className="agro-desc">
        At Positive Enterprises, we offer a wide range of stationery products
        including office supplies, school essentials, and customized bulk
        orders. Our focus is on quality materials, timely delivery, and trusted
        partnerships worldwide.
      </p>

     <Link to="/about" className="agro-btn">
  Discover more
</Link>

    </div>

  </div>
</section>





{/* ================= MACHINERY EXPORT SECTION ================= */}
<section className="agro-export">
  <div className="agro-container">

    {/* LEFT IMAGE */}
    <div className="agro-image">
      <img src={machine} alt="Machinery Export" />

      {/* <div className="agro-badge">
        Heavy-Duty Machinery.<br />Built to Perform.
      </div> */}
    </div>

    {/* RIGHT CONTENT */}
    <div className="agro-content">
      <span className="agro-tagline">From India to the World</span>

      <h2>Advanced Machinery Solutions</h2>

      <div className="agro-points">
        <span>✔ Industrial Grade</span>
        <span>✔ Global Standards</span>
      </div>

      <p className="agro-highlight">
        Delivering robust machinery and spare parts designed for performance,
        durability, and operational excellence.
      </p>

      <p className="agro-desc">
        Positive Enterprises supplies high-quality machinery and components for
        agricultural, industrial, and commercial use. With strict quality
        checks, reliable sourcing, and global logistics support, we ensure
        long-term performance and customer satisfaction.
      </p>

      <Link to="/about" className="agro-btn">
  Discover more
</Link>

    </div>

  </div>
</section>



<section className="agro-export">
  <div className="agro-container">

    {/* LEFT IMAGE */}
    <div className="agro-image">
      <img src={htshirts} alt="Machinery Export" style={{height:"500px"}} />

      {/* <div className="agro-badge">
       Premium Textile Solutions
      </div> */}
    </div>

    {/* RIGHT CONTENT */}
    <div className="agro-content">
      <span className="agro-tagline">From India to the World</span>

      <h2>Superior Fabric Quality</h2>

      <div className="agro-points">
        <span>✔ Industrial Grade</span>
        <span>✔ Global Standards</span>
      </div>

      <p className="agro-highlight">
       Delivering high-quality textiles designed for comfort, durability, and style across diverse applications.
      </p>

      <p className="agro-desc">
        Positive Enterprises offers a wide range of premium textile products including fabrics, garments, and textile materials for domestic and international markets. With strict quality control, modern processing techniques, and reliable supply chains, we ensure consistent quality, timely delivery, and complete customer satisfaction.
      </p>

      <Link to="/about" className="agro-btn">
  Discover more
</Link>

    </div>

  </div>
</section>





    <section className="features-section">
  <h2 className="section-title">Our Main Products</h2>

  <div className="features-grid">

       <Link to="/category/agro" className="product-card">
        <img src={hagro} alt="agro" />
        <h3>Agro Products</h3>
        <p>High quality agricultural products</p>
      </Link>
    {/* </div> */}

    {/* <div className="feature-card"> */}
      
       <Link to="/category/stationary" className="product-card">
        <img src={hstationary} alt="Stationary " />
   
      <h3>Stationary</h3>
      <p>Wide range of office and school stationary.</p>
      </Link>
    {/* </div> */}

    {/* <div className="feature-card"> */}
       <Link to="/category/machinery" className="product-card">
      <img src={hmachine} alt="Machinery"/>
      <h3>Machinery</h3>
      <p>Durable and reliable machinery for your operations.</p>
      </Link>
       <Link to="/category/textiles" className="product-card">
      <img src={htshirt} alt="Texttiles"/>
     <div className="head"> <h3>Textiles</h3></div>
      <p>Durable and reliable machinery for your operations.</p>
      </Link>
    {/* </div> */}
  </div>
</section>

    </div>
  );
};

export default HomePage;
