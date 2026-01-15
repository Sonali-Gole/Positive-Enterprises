import { Routes, Route, BrowserRouter } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";

import ScrollToTop from "./components/scrollTop/ScrollToTop";

import Home from "./components/home/Home";
import About from "./components/about/About";
import Contact from "./components/contact/Contact";

import Products from "./components/product/Products";
// import ProductsPage from "./components/product/ProductsPage";
// import Category from "./components/product/Category";
// import ProductDetails from "./components/product/ProductDetails";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/products/:category" element={<Products />} />
        {/* <Route path="/products/:category" element={<ProductsPage />} /> */}
        {/* <Route path="/product/:id" element={<ProductDetails />} /> */}
        {/* <Route path="/category/:name" element={<Category />} /> */}
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
