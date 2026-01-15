// import { Link } from "react-router-dom";
// import "./product.css";

// import hagro from "../../assets/images/agro/hagro.png";
// import hmachine from "../../assets/images/machinery/hmachine.png";
// import hstationary from "../../assets/images/stationary/hstationary.png";
// import htshirt from "../../assets/images/textiles/htshirt.png";

// import BackButton from "../backbutton/BackButton";

// export default function Products() {
//   return (
//    <>
//    <BackButton/>
//     <div className="products-main-grid">

//       <Link to="/products/agro" className="product-box">
//         <img src={hagro} alt="Agro Products" />
//         <h3>Agro Products</h3>
//       </Link>

//       <Link to="/products/machinery" className="product-box">
//         <img src={hmachine} alt="Machinery" />
//         <h3>Machinery</h3>
//       </Link>

//       <Link to="/products/stationary" className="product-box">
//         <img src={hstationary} alt="Stationary" />
//         <h3>Stationary</h3>
//       </Link>

//       <Link to="/products/textiles" className="product-box">
//         <img src={htshirt} alt="texttile" />
//         <h3>Garments</h3>
//       </Link>

//     </div>
//    </>
    
//   );
// }


import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ProductCard from "./ProductCard";
import "./product.css";
import BackButton from "../backbutton/BackButton";

function Product() {
  const API_BASE = import.meta.env.VITE_API_BASE_URL;
  const domainName = import.meta.env.VITE_DOMAIN_NAME;

  const { category } = useParams(); // slug from URL

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetchData();
  }, [category]);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [catRes, prodRes] = await Promise.all([
        axios.get(`${API_BASE}/categories`, {
          params: { domainName },
        }),
        axios.get(`${API_BASE}/products`, {
          params: { domainName },
        }),
      ]);

      setCategories(catRes.data?.data || []);
      setProducts(prodRes.data?.data || []);
    } catch (err) {
      console.error("Product page error:", err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= ACTIVE CATEGORY ================= */
  const activeCategory = useMemo(() => {
    return categories.find(
      (c) =>
        c.slug === category ||
        c.name?.toLowerCase().replace(/\s+/g, "-") === category
    );
  }, [categories, category]);

  /* ================= FILTER PRODUCTS ================= */
  const filteredProducts = useMemo(() => {
    if (!activeCategory) return [];
    return products.filter(
      (p) => String(p.categoryId) === String(activeCategory._id)
    );
  }, [products, activeCategory]);

  /* ================= UI ================= */
  return (
   <>
   <BackButton/>
    <div className="product-page">
      <h2 className="product-heading">
        {activeCategory?.name || "Products"}
      </h2>

      {loading && <p className="loading-text">Loading products...</p>}

      {!loading && filteredProducts.length === 0 && (
        <p className="no-products">No products found</p>
      )}

      <div className="products-wrapper">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
   </>
  );
}

export default Product;
