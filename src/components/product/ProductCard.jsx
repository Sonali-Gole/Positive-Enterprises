

// import { useEffect, useState } from "react";
// import axios from "axios";
// import "./productCard.css";

// function ProductCard({ product }) {
//   const API_BASE = import.meta.env.VITE_API_BASE_URL;

//   const [image, setImage] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const handleEnquiryClick = () => {
//     navigate("/contact", {
//       state: {
//         productName: product.title, // 👈 product name pass
//       },
//     });
//   };

//   /* ================= IMAGE ================= */
//   useEffect(() => {
//     if (product?._id) fetchImage();
//   }, [product?._id]);

//   const fetchImage = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/product-images`, {
//         params: { productId: product._id },
//       });
//       setImage(res.data?.data?.[0]?.image || null);
//     } catch {
//       setImage(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= ATTR HELPERS ================= */
//   const getAttr = (key) =>
//     product.attributes?.find((a) => a.attributeKey === key)?.values?.[0];

//   const title = getAttr("title") || "Product";
//   const description = truncateText(getAttr("description"), 14);
//   const usage = getAttr("usage");

//   /* ================= UI ================= */
//   return (
//     <div className="product-card">
//       <div className="product-image">
//         {loading ? (
//           <div className="img-placeholder">Loading...</div>
//         ) : image ? (
//           <img src={image} alt={title} />
//         ) : (
//           <div className="img-placeholder">No Image</div>
//         )}
//       </div>

//       <div className="product-content">
//         <h5>{title}</h5>
//         <p className="desc">{description}</p>

//         {usage && (
//           <p className="usage">
//             <strong>Usage:</strong> {usage}
//           </p>
//         )}

//         <div className="attrs">
//           {product.attributes
//             ?.filter(
//               (a) => !["title", "description", "usage"].includes(a.attributeKey)
//             )
//             .map((attr) =>
//               attr.values.map((val, idx) => (
//                 <span key={idx} className="chip">
//                   {attr.attributeKey}: {val}
//                 </span>
//               ))
//             )}
//         </div>
//         <div className="d-flex flex-column">
//           <button className="btn btn-success"  
//           onClick={handleEnquiryClick}>
//             Enquiry Now
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductCard;

// /* ================= HELPER ================= */
// function truncateText(text, wordLimit = 12) {
//   if (!text) return "";
//   const words = text.split(" ");
//   return words.length > wordLimit
//     ? words.slice(0, wordLimit).join(" ") + "..."
//     : text;
// }



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";   // ✅ IMPORTANT
import axios from "axios";
import "./productCard.css";

function ProductCard({ product }) {
  const API_BASE = import.meta.env.VITE_API_BASE_URL;
  const navigate = useNavigate(); // ✅ INIT

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ================= ENQUIRY BUTTON ================= */
  const handleEnquiryClick = () => {
    navigate("/contact", {
      state: {
        productName:
          product.attributes?.find(
            (a) => a.attributeKey === "title"
          )?.values?.[0] || "Product",
      },
    });
  };

  /* ================= IMAGE ================= */
  useEffect(() => {
    if (product?._id) fetchImage();
  }, [product?._id]);

  const fetchImage = async () => {
    try {
      const res = await axios.get(`${API_BASE}/product-images`, {
        params: { productId: product._id },
      });
      setImage(res.data?.data?.[0]?.image || null);
    } catch {
      setImage(null);
    } finally {
      setLoading(false);
    }
  };

  /* ================= ATTR HELPERS ================= */
  const getAttr = (key) =>
    product.attributes?.find((a) => a.attributeKey === key)?.values?.[0];

  const title = getAttr("title") || "Product";
  const description = truncateText(getAttr("description"), 14);
  const usage = getAttr("usage");


const ATTRIBUTE_LABELS = {
  brand: "Brand",
  power: "Power",
  type: "Type",
  color: "Color",
  size: "Size",
  material: "Material",
};



  /* ================= UI ================= */
  return (
    <div className="product-card">
      <div className="product-image">
        {loading ? (
          <div className="img-placeholder">Loading...</div>
        ) : image ? (
          <img src={image} alt={title} />
        ) : (
          <div className="img-placeholder">No Image</div>
        )}
      </div>

      <div className="product-content">
        <h5>{title}</h5>
        <p className="desc">{description}</p>

        {usage && (
          <p className="usage">
            <strong>Usage:</strong> {usage}
          </p>
        )}

<div className="attrs">
  {product.attributes
    ?.filter(
      (a) => !["title", "description", "usage"].includes(a.attributeKey)
    )
    .map((attr) =>
      attr.values.map((val, idx) => (
        <span key={idx} className="chip">
          {attr.attributeKey}: {val}
        </span>
      ))
    )}
</div>



        {/* <div className="d-flex flex-column">
          <button
            className="btn btn-success"
            onClick={handleEnquiryClick}
          >
            Enquiry Now
          </button>
        </div> */}

          <div className="enquiry-btn-wrapper">
  <button
    className="btn btn-success w-100"
    onClick={handleEnquiryClick}
  >
    Enquiry Now
  </button>
</div>


      </div>
    </div>
  );
}

export default ProductCard;

/* ================= HELPER ================= */
function truncateText(text, wordLimit = 12) {
  if (!text) return "";
  const words = text.split(" ");
  return words.length > wordLimit
    ? words.slice(0, wordLimit).join(" ") + "..."
    : text;
}
