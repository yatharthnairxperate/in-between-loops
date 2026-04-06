import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartSidebar from "./components/CartSidebar";
import Toast from "./components/Toast";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import Contact from "./pages/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <CartSidebar />
      <Toast />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="*"
          element={
            <div
              className="min-h-screen flex flex-col items-center justify-center text-center px-4"
              style={{ background: "#fdfbf7" }}
            >
              <p className="text-6xl mb-4">🌸</p>
              <h1
                className="text-3xl font-bold mb-2"
                style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}
              >
                Page Not Found
              </h1>
              <p
                className="text-sm mb-8"
                style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}
              >
                This bloom seems to have wandered off.
              </p>
              <a
                href="/"
                className="btn-primary px-8 py-3.5 rounded-full text-sm font-semibold"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Go Home
              </a>
            </div>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}
