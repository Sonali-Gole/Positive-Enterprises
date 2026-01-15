// import { Navigate, useNavigate, useParams } from "react-router-dom";
// import { productsData } from "../product/productsData";
// import "./productDetails.css";
// import BackButton from "../backbutton/BackButton";

// const ProductDetails = () => {
//   const { id } = useParams();

//   // const product = productsData[category]?.find(
//   //   (item) => item.id === Number(id)
//   // );

//     const navigate = useNavigate();


//   const product = Object.values(productsData)
//     .flat()
//     .find((item) => item.id === Number(id));

//   if (!product) {
//     return <h2 style={{ textAlign: "center" }}>Product Not Found</h2>;
//   }

//   return (
//    <>
//    <BackButton/>
//     <div className="product-details">
//       <img src={product.image} alt={product.name} />

//       <div className="details-content">
//         <h1>{product.name}</h1>
//         <p>{product.description}</p>

//         <ul>
//           <li>High Quality</li>
//           <li>Reliable Supplier</li>
//           <li>Best Price</li>
//         </ul>

//         <button
//           onClick={() =>
//             navigate("/contact", {
//               state: { productName: product.name },
//             })
//           }
//         >
//           Enquire Now
//         </button>
       
//       </div>
//     </div>
//    </>
//   );
// };

// export default ProductDetails;
