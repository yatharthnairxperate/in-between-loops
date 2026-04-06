import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star, Eye } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function ProductCard({ product, className = "" }) {
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  function handleAddToCart(e) {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: 1,
      selectedColor: product.colors[0],
    });
  }

  function handleWishlist(e) {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <Link to={`/products/${product.id}`} className={`product-card group block rounded-2xl overflow-hidden bg-white ${className}`} style={{ boxShadow: "0 2px 12px rgba(61,53,48,0.07)" }}>
      {/* Image */}
      <div className="img-zoom relative aspect-square bg-beige-50">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && product.badge !== "Sold Out" && (
            <span
              className="badge px-2 py-1 rounded-full text-white"
              style={{
                background: product.badge === "New"
                  ? "linear-gradient(135deg,#c4b5e0,#8c78bc)"
                  : product.badge === "Limited"
                  ? "linear-gradient(135deg,#f7e08a,#e0a830)"
                  : product.badge === "Custom"
                  ? "linear-gradient(135deg,#9bb8d4,#5a8ab8)"
                  : "linear-gradient(135deg,#f5b8a0,#e87a55)",
              }}
            >
              {product.badge}
            </span>
          )}
          {product.badge === "Sold Out" && (
            <span className="badge px-2 py-1 rounded-full text-white" style={{ background: "rgba(61,53,48,0.65)" }}>
              Sold Out
            </span>
          )}
          {discount && (
            <span className="badge px-2 py-1 rounded-full text-white" style={{ background: "#e6344a" }}>
              -{discount}%
            </span>
          )}
        </div>

        {/* Action buttons overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={handleWishlist}
            className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center heart-btn"
            style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
            aria-label="Wishlist"
          >
            <Heart
              size={15}
              className={wishlisted ? "heart-btn active" : ""}
              style={{ color: wishlisted ? "#e6344a" : "#3d3530", fill: wishlisted ? "#e6344a" : "none" }}
            />
          </button>
          <Link
            to={`/products/${product.id}`}
            className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
            aria-label="Quick view"
            style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
          >
            <Eye size={15} style={{ color: "#3d3530" }} />
          </Link>
        </div>

        {/* Add to cart on hover */}
        {product.inStock && (
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              className="w-full py-2.5 text-sm font-medium flex items-center justify-center gap-2 text-white"
              style={{ background: "linear-gradient(135deg,#f5b8a0,#e87a55)", fontFamily: "Inter, sans-serif" }}
            >
              <ShoppingBag size={14} />
              Add to Cart
            </button>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs mb-1 capitalize" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
          {product.category === "single" ? "Single Flower" : product.category === "sets" ? "Gift Set" : product.category}
        </p>
        <h3
          className="text-sm font-medium mb-2 line-clamp-2"
          style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}
        >
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={11}
                className={s <= Math.floor(product.rating) ? "star filled" : "star"}
                style={{
                  fill: s <= Math.floor(product.rating) ? "#f0997a" : "none",
                  color: s <= Math.floor(product.rating) ? "#f0997a" : "#d4c4aa",
                }}
              />
            ))}
          </div>
          <span className="text-xs" style={{ color: "#b8a48a" }}>({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif", fontSize: "0.95rem" }}>
            ₹{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-xs line-through" style={{ color: "#b8a48a" }}>
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
