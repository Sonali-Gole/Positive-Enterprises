// import { useParams } from "react-router-dom";
// import { productsData } from "../data/productsData";
// import ProductCard from "../cards/ProductCard";
// import "./product.css";

// export default function ProductsPage() {
//   const { category } = useParams();
//   const products = productsData[category] || [];

//   return (
//     <div className="products-grid">
//       {products.map((item) => (
//         <ProductCard key={item.id} product={item} />
//       ))}
//     </div>
//   );
// }


// import { useParams, Link } from "react-router-dom";
// import { productsData } from "../product/productsData";
// import ProductCard from "../product/ProductCard";

// import "./product.css";   // css file same ठेवा
// import BackButton from "../backbutton/BackButton";

// export default function ProductsPage() {
//   const { category } = useParams();
//   const products = productsData[category] || [];


//   return (


//     <>
//     <BackButton/>
//     <div className="products-page">

//       {/* CATEGORY TITLE */}
//       <h2 className="category-title">
//         {category?.toUpperCase()} PRODUCTS
//       </h2>
// {/* 
//       {/* 👉 GET ENQUIRY BUTTON */}
//       {/* <div className="enquiry-btn-wrapper">
//         <Link to="/contact" className="enquiry-btn">
//           Get Enquiry
//         </Link>
//       </div> */} 

//       {/* PRODUCTS GRID */}
//       <div className="products-grid">
//         {products.map((p) => (
//           <ProductCard key={p.id} product={p}  />
//         ))}
//       </div>

//     </div>
//     </>
//   );
// }
