import "./About.css";
import agimg from "../../assets/images/agro/agimg.png";
import aboutst from "../../assets/images/stationary/aboutst.png";
import machinimg from "../../assets/images/machinery/machinimg.png";
import profimg from "../../assets/images/about/profimg.png";
import htshirts from "../../assets/images/textiles/htshirts.png";
import BackButton from "../backbutton/BackButton";

export default function About() {
  return (
    <>
      <BackButton />

      <section className="about-page">
        {/* AGRO SECTION */}
        <div className="about-row">
          <div className="about-content">
            <h2>Agro Products</h2>
            <p>
              We provide high-quality agro products that support farmers and
              agricultural businesses. Our products are carefully sourced to
              ensure better yield, quality, and sustainability.
            </p>
            <p>
              Agriculture is the backbone of our economy, and we are proud to
              contribute by supplying reliable agro solutions.
            </p>
          </div>

          <div className="about-image">
            <img src={agimg} alt="Agro Products" />
          </div>
        </div>

        {/* STATIONERY SECTION */}
        {/* <div className="about-row reverse">
        <div className="about-image">
          <img src={aboutst} alt="Agro Products" />
        </div>

        <div className="about-content">
          <h2>Stationery Products</h2>
          <p>
            We offer a wide range of stationery products for schools, offices,
            and institutions. Our stationery items are durable, affordable, and
            suitable for daily use.
          </p>
          <p>
            From basic office supplies to educational materials, we cover all
            your stationery needs.
          </p>
        </div>
      </div> */}

        <div className="about-row">
          <div className="about-image">
            <img src={aboutst} alt="Stationery Products" />
          </div>

          <div className="about-content">
            <h2>Stationery Products</h2>
            <p>
              We offer a wide range of stationery products for schools, offices,
              and institutions. Our stationery items are durable, affordable,
              and suitable for daily use.
            </p>
            <p>
              From basic office supplies to educational materials, we cover all
              your stationery needs.
            </p>
          </div>
        </div>

        {/* MACHINERY SECTION */}
        <div className="about-row">
          <div className="about-content">
            <h2>Machinery & Spare Parts</h2>
            <p>
              Our machinery and spare parts are designed for high performance,
              durability, and long service life. We help industries improve
              efficiency and reduce downtime.
            </p>
            <p>
              Quality and reliability are at the core of our machinery
              solutions.
            </p>
          </div>

          <div className="about-image">
            <img src={machinimg} alt="Agro Products" />
          </div>
        </div>

        {/* TEXTILES SECTION */}

        <div className="about-row">
          <div className="about-image">
            <img src={htshirts} alt="Stationery Products" />
          </div>

          <div className="about-content">
            <h2>Textiles Products</h2>
            <p>
              Delivering premium textiles crafted with precision, elegance, and
              long-lasting performance for modern fashion and industrial needs.
            </p>
            <p>
              Supplying robust and reliable textile solutions engineered for
              industrial, commercial, and apparel applications worldwide.
            </p>
          </div>
        </div>

        <div className="blog-container">
          {/* Blog Image */}
          {/* <div className="blog-image">
          <img src={blogimg} alt="Blog" />
        </div> */}

          {/* Blog Content */}
          <div className="blog-content card py-5 p-5">
            <h2>Quality and Reliability in Every Product</h2>
            <p>
              By Sharad Anant Pawar – Owner, Positive Enterprises In today’s
              fast-growing and competitive business environment, quality,
              reliability, and trust are the pillars of long-term success. At
              Positive Enterprises, we believe that every product and service we
              deliver should create value, build confidence, and support
              sustainable growth for our clients.
            </p>

            {/* Author */}
            <div className="blog-author">
              <img src={profimg} alt="Author" />
              <div>
                <h5>Mr.Sharad Pawar</h5>
                <span>Founder</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
