import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, ShoppingBag, Star, Minus, Plus, ChevronRight, ZoomIn, ArrowLeft, Package, Truck, RefreshCw, Shield } from "lucide-react";
import { products, colors } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || "");
  const [activeTab, setActiveTab] = useState("description");
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (product) {
      setActiveImage(0);
      setSelectedColor(product.colors[0]);
      setQuantity(1);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <p className="text-5xl mb-4">🌸</p>
        <h2 className="text-2xl font-bold mb-2" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>Product not found</h2>
        <Link to="/products" className="btn-primary mt-6 px-6 py-3 rounded-full text-sm font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
          Back to Shop
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const wishlisted = isWishlisted(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  function handleAddToCart() {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity,
      selectedColor,
    });
  }

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }

  return (
    <main className="min-h-screen" style={{ background: "#fdfbf7" }}>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-xs" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
          <Link to="/" className="hover:text-peach-400 transition-colors" style={{ color: "#b8a48a" }}>Home</Link>
          <ChevronRight size={12} />
          <Link to="/products" className="hover:text-peach-400 transition-colors" style={{ color: "#b8a48a" }}>Shop</Link>
          <ChevronRight size={12} />
          <span style={{ color: "#3d3530" }}>{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 mb-20">
          {/* Images */}
          <div className="space-y-3">
            {/* Main Image */}
            <div
              className="relative rounded-2xl overflow-hidden aspect-square bg-beige-50 cursor-zoom-in"
              onMouseEnter={() => setZoomed(true)}
              onMouseLeave={() => setZoomed(false)}
              onMouseMove={handleMouseMove}
              style={{ boxShadow: "0 4px 24px rgba(61,53,48,0.1)" }}
            >
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-300"
                style={{
                  transform: zoomed ? "scale(1.5)" : "scale(1)",
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                }}
              />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.badge && product.badge !== "Sold Out" && (
                  <span
                    className="badge px-2.5 py-1 rounded-full text-white"
                    style={{ background: product.badge === "New" ? "linear-gradient(135deg,#c4b5e0,#8c78bc)" : "linear-gradient(135deg,#f5b8a0,#e87a55)" }}
                  >
                    {product.badge}
                  </span>
                )}
                {discount && (
                  <span className="badge px-2.5 py-1 rounded-full text-white" style={{ background: "#e6344a" }}>
                    -{discount}% OFF
                  </span>
                )}
              </div>
              <button
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center"
                style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                aria-label="Zoom"
              >
                <ZoomIn size={15} style={{ color: "#3d3530" }} />
              </button>
              {/* Nav arrows for images */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage((i) => (i - 1 + product.images.length) % product.images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow"
                  >
                    <ArrowLeft size={14} style={{ color: "#3d3530" }} />
                  </button>
                  <button
                    onClick={() => setActiveImage((i) => (i + 1) % product.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow"
                  >
                    <ChevronRight size={14} style={{ color: "#3d3530" }} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className="w-20 h-20 rounded-xl overflow-hidden shrink-0 transition-all"
                    style={{
                      border: activeImage === idx ? "2px solid #f5b8a0" : "2px solid transparent",
                      opacity: activeImage === idx ? 1 : 0.65,
                    }}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            {/* Category */}
            <Link
              to={`/products?category=${product.category}`}
              className="text-xs uppercase tracking-widest mb-2 inline-block"
              style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}
            >
              {product.category === "single" ? "Single Flower" : product.category === "sets" ? "Gift Set" : product.category}
            </Link>

            <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={15}
                    style={{
                      fill: s <= Math.floor(product.rating) ? "#f0997a" : "none",
                      color: s <= Math.floor(product.rating) ? "#f0997a" : "#d4c4aa",
                    }}
                  />
                ))}
              </div>
              <span className="text-sm font-medium" style={{ color: "#3d3530" }}>{product.rating}</span>
              <span className="text-sm" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>
                ₹{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg line-through" style={{ color: "#b8a48a" }}>₹{product.originalPrice.toLocaleString()}</span>
                  <span className="badge px-2.5 py-1 rounded-full text-white text-xs" style={{ background: "#e6344a" }}>
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Short Description */}
            <p className="text-sm leading-relaxed mb-7" style={{ color: "#7a6a60", fontFamily: "Inter, sans-serif" }}>
              {product.description.split(".").slice(0, 2).join(".") + "."}
            </p>

            {/* Color */}
            <div className="mb-6">
              <p className="text-sm font-semibold mb-3 capitalize" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>
                Color: <span style={{ fontWeight: 400, color: "#7a6a60" }}>{selectedColor}</span>
              </p>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map((colorId) => {
                  const colorData = colors.find((c) => c.id === colorId);
                  return (
                    <button
                      key={colorId}
                      onClick={() => setSelectedColor(colorId)}
                      title={colorData?.label || colorId}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all capitalize"
                      style={{
                        background: selectedColor === colorId ? "#fff5f0" : "white",
                        color: selectedColor === colorId ? "#e87a55" : "#3d3530",
                        border: selectedColor === colorId ? "1.5px solid #f5b8a0" : "1.5px solid #e5d8c4",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      <span
                        className="w-3 h-3 rounded-full border"
                        style={{ background: colorData?.hex || "#ccc", borderColor: "rgba(0,0,0,0.1)" }}
                      />
                      {colorData?.label || colorId}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <p className="text-sm font-semibold mb-3" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Quantity</p>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-2 py-1.5 rounded-xl" style={{ border: "1.5px solid #e5d8c4", background: "white" }}>
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="qty-btn"
                    disabled={quantity <= 1}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="qty-btn"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <span className="text-sm" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              {product.inStock ? (
                <button
                  onClick={handleAddToCart}
                  className="btn-primary flex-1 py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  <ShoppingBag size={17} /> Add to Bag
                </button>
              ) : (
                <button
                  disabled
                  className="flex-1 py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 cursor-not-allowed"
                  style={{ background: "#e5d8c4", color: "#b8a48a", fontFamily: "Inter, sans-serif" }}
                >
                  <ShoppingBag size={17} /> Sold Out
                </button>
              )}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="w-14 rounded-xl flex items-center justify-center heart-btn transition-all"
                style={{ border: "1.5px solid #e5d8c4", background: wishlisted ? "#fff0f3" : "white" }}
                aria-label="Add to wishlist"
              >
                <Heart
                  size={18}
                  style={{ color: wishlisted ? "#e6344a" : "#3d3530", fill: wishlisted ? "#e6344a" : "none" }}
                />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { icon: Package, label: "Gift Ready", sub: "Beautifully packaged" },
                { icon: Truck, label: "Free Shipping", sub: "On orders above ₹999" },
                { icon: RefreshCw, label: "Lasts Forever", sub: "No wilting needed" },
                { icon: Shield, label: "Secure Payment", sub: "100% safe checkout" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-center gap-2 p-3 rounded-xl" style={{ background: "#f8f3ec" }}>
                  <Icon size={15} style={{ color: "#e87a55", shrink: 0 }} />
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>{label}</p>
                    <p className="text-xs" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mb-16">
          <div className="flex gap-1 p-1 rounded-2xl mb-8 w-fit" style={{ background: "#f8f3ec" }}>
            {["description", "materials", "care"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-5 py-2.5 rounded-xl text-sm font-medium capitalize transition-all duration-200"
                style={{
                  background: activeTab === tab ? "white" : "transparent",
                  color: activeTab === tab ? "#3d3530" : "#b8a48a",
                  fontFamily: "Inter, sans-serif",
                  boxShadow: activeTab === tab ? "0 2px 8px rgba(61,53,48,0.08)" : "none",
                }}
              >
                {tab === "care" ? "Care Guide" : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="max-w-2xl">
            {activeTab === "description" && (
              <div className="animate-fade-in">
                <p className="text-sm leading-relaxed" style={{ color: "#5a4a43", fontFamily: "Inter, sans-serif", lineHeight: 1.9 }}>
                  {product.description}
                </p>
              </div>
            )}
            {activeTab === "materials" && (
              <div className="animate-fade-in">
                <p className="text-sm leading-relaxed" style={{ color: "#5a4a43", fontFamily: "Inter, sans-serif", lineHeight: 1.9 }}>
                  {product.materials}
                </p>
              </div>
            )}
            {activeTab === "care" && (
              <div className="animate-fade-in">
                <p className="text-sm leading-relaxed" style={{ color: "#5a4a43", fontFamily: "Inter, sans-serif", lineHeight: 1.9 }}>
                  {product.care}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                You Might Also Love
              </h2>
              <Link
                to={`/products?category=${product.category}`}
                className="text-sm font-medium flex items-center gap-1"
                style={{ color: "#e87a55", fontFamily: "Inter, sans-serif" }}
              >
                See all <ChevronRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
