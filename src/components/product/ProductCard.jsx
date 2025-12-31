
import { useNavigate } from "react-router-dom";
import "./productCard.css";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      
      {/* IMAGE WRAPPER */}
      <div className="product-image-box">
        <img src={product.image} alt={product.name} />
      </div>

      <h3>{product.name}</h3>
      <p>{product.description}</p>

      <button
        className="enquiry-btn"
        onClick={(e) => {
          e.stopPropagation();
          navigate(`/product/${product.id}`);
        }}
      >
        Get Enquiry
      </button>
    </div>
  );
};

export default ProductCard;
