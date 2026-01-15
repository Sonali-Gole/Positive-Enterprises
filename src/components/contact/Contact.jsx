import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import BackButton from "../backbutton/BackButton";
import "./Contact.css";
import axios from "axios";

const ContactPage = () => {
  const API_BASE = import.meta.env.VITE_API_BASE_URL;
  const domainName = import.meta.env.VITE_DOMAIN_NAME; // 🔥 IMPORTANT

  const location = useLocation();
  const [contactInfo, setContactInfo] = useState(null);

  /* ================= CONTACT FORM ================= */
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    product: "",
    city: "",
    country: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  /* 🔹 Product auto-fill from Product page */
  useEffect(() => {
    if (location.state?.productName) {
      setFormData((prev) => ({
        ...prev,
        product: location.state.productName,
      }));
    }
  }, [location.state]);

useEffect(() => {
  const fetchContactInfo = async () => {
    try {
      const res = await axios.get(
        `${API_BASE}/contact-page?domainName=${domainName}`
      );
      setContactInfo(res.data);
    } catch (err) {
      console.error("Contact info fetch error", err);
    }
  };

  fetchContactInfo();
}, [API_BASE, domainName]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ================= SUBMIT CONTACT FORM ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API_BASE}/contact/submit`, {
        ...formData,
        domain: domainName, // ✅ SAME AS WORKING REF CODE
      });

      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        product: "",
        city: "",
        country: "",
        message: "",
      });

      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error("Enquiry submit error:", error);
      alert("Backend error: Enquiry not saved");
    }
  };

  /* ================= MANPOWER FORM ================= */
  const [manpowerData, setManpowerData] = useState({
    name: "",
    phone: "",
    company: "",
    address: "",
    requirement: "",
  });

  const [manpowerSuccess, setManpowerSuccess] = useState(false);

  const handleManpowerChange = (e) => {
    const { name, value } = e.target;
    setManpowerData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleManpowerSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API_BASE}/enquiry`, {
        ...manpowerData,
        domain: domainName,
        type: "manpower",
      });

      setManpowerSuccess(true);

      setManpowerData({
        name: "",
        phone: "",
        company: "",
        address: "",
        requirement: "",
      });

      setTimeout(() => setManpowerSuccess(false), 3000);
    } catch (err) {
      console.error("Manpower enquiry error:", err);
    }
  };

  return (
    <>
      <BackButton />

      <section className="py-5 bg-light">
        <div className="container px-3 px-md-0">

          {/* PAGE TITLE */}
          <div className="text-center mb-4 mb-md-5">
            <h2 className="fw-bold" style={{ fontSize: "45px" }}>
              Contact Us
            </h2>
            <p className="text-muted">
              Get in touch with POSITIVE ENTERPRISES for bulk Products supply worldwide
            </p>
          </div>

          <div className="row g-4">

            {/* CONTACT DETAILS */}
            <div className="col-12 col-md-5">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h4 className="fw-bold mb-3 text-center">
                    POSITIVE ENTERPRISES
                  </h4>
                  <p>
                    Connect with <strong>POSITIVE ENTERPRISES</strong>, a trusted bulk Agro,
                    Stationary and Machinery Parts supplier worldwide.
                  </p>
                 <p> 📍 {contactInfo?.description}</p>
                 <p className="mt-5">📞{contactInfo?.phone}</p>
                 {/* <p>📩{contactInfo?.email}</p> */}
                  <p>
                    <a
                      href="mailto:sharad_pawar160@gmail.com"
                      style={{ color: "#2e7d32", textDecoration: "none" }}
                    >
                      ✉️{contactInfo?.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* CONTACT FORM */}
            <div className="col-12 col-md-7">
              <div className="card shadow-sm ">
                <div className="card-body" style={{backgroundColor:"rgba(224, 227, 225, 0.54)"}}>
                  <h5 className="fw-bold mb-3">Send Us a Message</h5>

                  {success && (
                    <div className="alert alert-success">
                      Your enquiry has been submitted successfully!
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">

                      <div className="col-md-6">
                        <input
                          type="text"
                          name="name"
                          className="form-control"
                          placeholder="Your Name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          placeholder="Your Email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <input
                          type="tel"
                          name="phone"
                          className="form-control"
                          placeholder="Mobile Number"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <input
                          type="text"
                          name="product"
                          className="form-control"
                          placeholder="Product Interested In"
                          value={formData.product}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <input
                          type="text"
                          name="city"
                          className="form-control"
                          placeholder="City"
                          value={formData.city}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <input
                          type="text"
                          name="country"
                          className="form-control"
                          placeholder="Country"
                          value={formData.country}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-12">
                        <textarea
                          name="message"
                          className="form-control"
                          rows="4"
                          placeholder="Your Message"
                          required
                          value={formData.message}
                          onChange={handleChange}
                        ></textarea>
                      </div>

                      <div className="col-12">
                        <button type="submit" className="btn btn-primary w-100">
                          Submit Enquiry
                        </button>
                      </div>

                    </div>
                  </form>
                </div>
              </div>
            </div>

          </div>

          {/* MANPOWER SECTION (UNCHANGED UI) */}
          <section className="manpower-section">
            <div className="manpower-container">

              <div className="manpower-info">
                <h2>Manpower Supply</h2>
                <p>
                  We provide reliable skilled and unskilled manpower solutions.
                </p>
              </div>

              <div className="manpower-form">
                <h3>Manpower Enquiry</h3>

                {manpowerSuccess && (
                  <div className="alert alert-success">
                    Manpower enquiry submitted successfully!
                  </div>
                )}

                <form onSubmit={handleManpowerSubmit}>
                  <input type="text" name="name" placeholder="Your Name" required
                    value={manpowerData.name} onChange={handleManpowerChange} />

                  <input type="tel" name="phone" placeholder="Mobile Number" required
                    value={manpowerData.phone} onChange={handleManpowerChange} />

                  <input type="text" name="company" placeholder="Company Name" required
                    value={manpowerData.company} onChange={handleManpowerChange} />

                  <input type="text" name="address" placeholder="Place of Work" required
                    value={manpowerData.address} onChange={handleManpowerChange} />

                  <textarea name="requirement" placeholder="Manpower Requirement" required
                    value={manpowerData.requirement} onChange={handleManpowerChange} />

                  <button type="submit" className="btn btn-primary">
                    Send Enquiry
                  </button>
                </form>
              </div>

            </div>
          </section>

        </div>
      </section>
    </>
  );
};

export default ContactPage;
