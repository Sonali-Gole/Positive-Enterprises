// import React from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { productsData } from "../data/productsData";
// import BackButton from "../backbutton/BackButton";

// import "./product.css";

// const Category = () => {
//   const { name } = useParams();

//   const navigate = useNavigate();

//   const items = productsData[name?.toLowerCase()];

//   if (!items) {
//     return <h2 style={{ textAlign: "center" }}>No Products Found</h2>;
//   }

//   return (
//  <>
//   <BackButton />

//     <div className="category-page">
      
//       <h2 className="category-title">{name.toUpperCase()} PRODUCTS</h2>

//       <div className="category-grid">
//         {items.map((item) => (
//           <div
//             className="category-card"
//             key={item.id}
//             // onClick={() => navigate(`/product/${name}/${item.id}`)}
//           >
//             <img src={item.image} alt={item.name} />
//             <h3>{item.name}</h3>
//             <p>{item.description}</p>

//             {/* <button
//               className="btn btn-success mt-2"
//               onClick={() =>
//                 e.stopPropagation();
//           navigate(`/product/${product.id}`);
//               }
//             >
//               Get Enquiry
//             </button> */}
//              <button
//         className="btn btn-success mt-2"
//         onClick={(e) => {
//           e.stopPropagation();
//           navigate(`/product/${product.id}`);
//         }}
//       >Get Enquiry</button>
//           </div>
//         ))}
//       </div>
//     </div>
//  </>
//   );
// };

// export default Category;


// import React from "react";
// import { useParams } from "react-router-dom";
// import { productsData } from "../product/productsData";
// import BackButton from "../backbutton/BackButton";
// import ProductCard from "../product/ProductCard";

// import "./product.css";

// const Category = () => {
//   const { name } = useParams();

//   const items = productsData[name?.toLowerCase()] || [];

//   if (!items.length) {
//     return <h2 style={{ textAlign: "center" }}>No Products Found</h2>;
//   }

//   return (
//     <>
//       <BackButton />

//       <div className="category-page">
//         <h2 className="category-title">
//           {name.toUpperCase()} PRODUCTS
//         </h2>

//         <div className="products-grid">
//           {items.map((item) => (
//             <ProductCard key={item.id} product={item} />
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Category;
