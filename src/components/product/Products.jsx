import { Link } from "react-router-dom";
import "./product.css";

import hagro from "../../assets/images/agro/hagro.png";
import hmachine from "../../assets/images/machinery/hmachine.png";
import hstationary from "../../assets/images/stationary/hstationary.png";
import htshirt from "../../assets/images/textiles/htshirt.png";

import BackButton from "../backbutton/BackButton";

export default function Products() {
  return (
   <>
   <BackButton/>
    <div className="products-main-grid">

      <Link to="/products/agro" className="product-box">
        <img src={hagro} alt="Agro Products" />
        <h3>Agro Products</h3>
      </Link>

      <Link to="/products/machinery" className="product-box">
        <img src={hmachine} alt="Machinery" />
        <h3>Machinery</h3>
      </Link>

      <Link to="/products/stationary" className="product-box">
        <img src={hstationary} alt="Stationary" />
        <h3>Stationary</h3>
      </Link>

      <Link to="/products/textiles" className="product-box">
        <img src={htshirt} alt="texttile" />
        <h3>Garments</h3>
      </Link>

    </div>
   </>
    
  );
}
