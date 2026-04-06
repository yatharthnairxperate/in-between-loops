import { Link } from "react-router-dom";
import { ShoppingBag, ArrowRight, Minus, Plus, Trash2, Tag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function Cart() {
  const { items, removeItem, updateQty, totalItems, totalPrice, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  const discount = promoApplied ? Math.floor(totalPrice * 0.1) : 0;
  const shipping = totalPrice >= 999 ? 0 : 99;
  const finalPrice = totalPrice - discount + shipping;

  function applyPromo() {
    if (promoCode.toUpperCase() === "BLOOM10") {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Invalid promo code. Try BLOOM10");
      setPromoApplied(false);
    }
  }

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8" style={{ background: "#fdfbf7" }}>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
          Your Bag
          {totalItems > 0 && (
            <span className="text-base font-normal ml-3" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
              ({totalItems} {totalItems === 1 ? "item" : "items"})
            </span>
          )}
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "#f8f3ec" }}>
              <ShoppingBag size={36} style={{ color: "#d4c4aa" }} />
            </div>
            <h2 className="text-xl font-semibold mb-2" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>Your bag is empty</h2>
            <p className="text-sm mb-8" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
              Add some beautiful handcrafted blooms!
            </p>
            <Link
              to="/products"
              className="btn-primary px-8 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Shop Now <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.selectedColor}`}
                  className="flex gap-4 bg-white p-4 rounded-2xl"
                  style={{ boxShadow: "0 2px 12px rgba(61,53,48,0.07)" }}
                >
                  <Link to={`/products/${item.id}`}>
                    <img src={item.image} alt={item.name} className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/products/${item.id}`}>
                      <h3 className="font-semibold mb-1" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-xs capitalize mb-3" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
                      Color: {item.selectedColor}
                    </p>
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2" style={{ border: "1.5px solid #e5d8c4", borderRadius: "12px", padding: "4px 8px", background: "white" }}>
                        <button onClick={() => updateQty(item.id, item.selectedColor, item.quantity - 1)} className="qty-btn" disabled={item.quantity <= 1}>
                          <Minus size={12} />
                        </button>
                        <span className="w-6 text-center text-sm font-medium" style={{ color: "#3d3530" }}>{item.quantity}</span>
                        <button onClick={() => updateQty(item.id, item.selectedColor, item.quantity + 1)} className="qty-btn">
                          <Plus size={12} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </span>
                        <button
                          onClick={() => removeItem(item.id, item.selectedColor)}
                          className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={14} style={{ color: "#e87878" }} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="text-sm underline"
                style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}
              >
                Clear cart
              </button>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 sticky top-24" style={{ boxShadow: "0 4px 20px rgba(61,53,48,0.08)" }}>
                <h2 className="text-xl font-bold mb-6" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>Order Summary</h2>

                {/* Promo Code */}
                <div className="mb-6">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#b8a48a" }} />
                      <input
                        type="text"
                        placeholder="Promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="input-field w-full pl-9 pr-3 py-2.5 rounded-xl text-sm"
                        style={{ fontFamily: "Inter, sans-serif" }}
                      />
                    </div>
                    <button
                      onClick={applyPromo}
                      className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
                      style={{ background: promoApplied ? "#dcfce7" : "#f8f3ec", color: promoApplied ? "#16a34a" : "#3d3530", fontFamily: "Inter, sans-serif" }}
                    >
                      {promoApplied ? "Applied!" : "Apply"}
                    </button>
                  </div>
                  {promoError && <p className="text-xs mt-1" style={{ color: "#e6344a", fontFamily: "Inter, sans-serif" }}>{promoError}</p>}
                  {promoApplied && <p className="text-xs mt-1" style={{ color: "#16a34a", fontFamily: "Inter, sans-serif" }}>10% discount applied!</p>}
                  <p className="text-xs mt-1" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>Try: BLOOM10</p>
                </div>

                {/* Price breakdown */}
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
                    <span style={{ color: "#7a6a60" }}>Subtotal ({totalItems} items)</span>
                    <span style={{ color: "#3d3530" }}>₹{totalPrice.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
                      <span style={{ color: "#16a34a" }}>Discount (BLOOM10)</span>
                      <span style={{ color: "#16a34a" }}>-₹{discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
                    <span style={{ color: "#7a6a60" }}>Shipping</span>
                    <span style={{ color: shipping === 0 ? "#16a34a" : "#3d3530" }}>
                      {shipping === 0 ? "Free" : `₹${shipping}`}
                    </span>
                  </div>
                </div>

                <div className="border-t pt-4 mb-6" style={{ borderColor: "#e5d8c4" }}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Total</span>
                    <span className="text-xl font-bold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>₹{finalPrice.toLocaleString()}</span>
                  </div>
                  <p className="text-xs mt-1" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>Inclusive of all taxes</p>
                </div>

                <Link
                  to="/checkout"
                  className="btn-primary w-full py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 mb-3"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Proceed to Checkout <ArrowRight size={16} />
                </Link>
                <Link
                  to="/products"
                  className="btn-outline w-full py-3 rounded-xl text-sm font-medium flex items-center justify-center"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
