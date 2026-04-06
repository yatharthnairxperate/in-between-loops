import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import logo from "../assets/logo.jpg";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { products } from "../data/products";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const { totalItems, setIsOpen } = useCart();
  const { wishlist } = useWishlist();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const results = products
        .filter((p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
        setSearchQuery("");
        setSearchResults([]);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSearchSelect(productId) {
    navigate(`/products/${productId}`);
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  }

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Shop" },
    { to: "/about", label: "Our Story" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-peach-300 via-lavender-200 to-peach-200 text-center py-2 px-4 text-sm font-sans" style={{ color: "#5a4a43" }}>
        <span>Free shipping on orders above ₹999 ✦ Handcrafted with love in India</span>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-beige-200"
            : "bg-beige-50/95 backdrop-blur-sm"
        }`}
        style={{
          background: scrolled
            ? "rgba(255,251,247,0.95)"
            : "rgba(253,251,247,0.98)",
        }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src={logo} alt="In Between Loops" className="w-10 h-10 rounded-full object-cover" style={{ boxShadow: "0 1px 6px rgba(61,53,48,0.15)" }} />
            <div className="leading-tight">
              <span
                className="font-serif text-lg font-semibold tracking-wide block"
                style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}
              >
                In Between
              </span>
              <span
                className="text-xs tracking-[0.18em] uppercase block"
                style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif", letterSpacing: "0.16em" }}
              >
                Loops
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `nav-link text-sm font-medium transition-colors ${
                    isActive
                      ? "active"
                      : ""
                  }`
                }
                style={({ isActive }) => ({
                  color: isActive ? "#e87a55" : "#3d3530",
                  fontFamily: "Inter, sans-serif",
                })}
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/products?category=custom"
              className="nav-link text-sm font-medium"
              style={{ color: "#c4b5e0", fontFamily: "Inter, sans-serif" }}
            >
              Custom Orders
            </NavLink>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div ref={searchRef} className="relative">
              <button
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  if (!searchOpen) setTimeout(() => searchRef.current?.querySelector("input")?.focus(), 100);
                }}
                className="p-2 rounded-full hover:bg-peach-50 transition-colors"
                aria-label="Search"
              >
                <Search size={18} style={{ color: "#3d3530" }} />
              </button>
              {searchOpen && (
                <div className="absolute right-0 top-10 w-72 bg-white rounded-2xl shadow-xl border border-beige-200 overflow-hidden animate-scale-in z-50">
                  <div className="flex items-center gap-2 p-3 border-b border-beige-100">
                    <Search size={16} style={{ color: "#b8a48a" }} />
                    <input
                      type="text"
                      placeholder="Search flowers, bouquets..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 text-sm outline-none bg-transparent"
                      style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery("")}>
                        <X size={14} style={{ color: "#b8a48a" }} />
                      </button>
                    )}
                  </div>
                  {searchResults.length > 0 && (
                    <ul className="py-1">
                      {searchResults.map((p) => (
                        <li key={p.id}>
                          <button
                            className="w-full flex items-center gap-3 px-3 py-2 hover:bg-beige-50 transition-colors text-left"
                            onClick={() => handleSearchSelect(p.id)}
                          >
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              className="w-9 h-9 rounded-lg object-cover"
                            />
                            <div>
                              <p className="text-sm font-medium" style={{ color: "#3d3530" }}>{p.name}</p>
                              <p className="text-xs" style={{ color: "#b8a48a" }}>₹{p.price.toLocaleString()}</p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {searchQuery.length > 1 && searchResults.length === 0 && (
                    <p className="p-3 text-sm text-center" style={{ color: "#b8a48a" }}>No products found</p>
                  )}
                </div>
              )}
            </div>

            {/* Wishlist */}
            <Link
              to="/products"
              className="relative p-2 rounded-full hover:bg-peach-50 transition-colors"
              aria-label="Wishlist"
            >
              <Heart size={18} style={{ color: "#3d3530" }} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-white flex items-center justify-center badge" style={{ background: "#e6344a", fontSize: "0.6rem" }}>
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button
              onClick={() => setIsOpen(true)}
              className="relative p-2 rounded-full hover:bg-peach-50 transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag size={18} style={{ color: "#3d3530" }} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-white flex items-center justify-center badge animate-pulse-soft" style={{ background: "#f5b8a0", fontSize: "0.6rem", color: "white" }}>
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu */}
            <button
              className="md:hidden p-2 rounded-full hover:bg-peach-50 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={18} style={{ color: "#3d3530" }} /> : <Menu size={18} style={{ color: "#3d3530" }} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-beige-200 bg-white animate-fade-in-up">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive ? "bg-peach-50" : "hover:bg-beige-50"
                    }`
                  }
                  style={({ isActive }) => ({
                    color: isActive ? "#e87a55" : "#3d3530",
                    fontFamily: "Inter, sans-serif",
                  })}
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/products?category=custom"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-beige-50"
                style={{ color: "#c4b5e0", fontFamily: "Inter, sans-serif" }}
              >
                Custom Orders
              </NavLink>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
