import { X, ShoppingBag, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect } from "react";

export default function CartSidebar() {
  const { items, isOpen, setIsOpen, removeItem, updateQty, totalItems, totalPrice } = useCart();

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 overlay z-40"
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <div
        className="fixed right-0 top-0 h-full w-full sm:w-[420px] z-50 flex flex-col animate-slide-in-right"
        style={{ background: "#fdfbf7" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor: "#e5d8c4" }}>
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} style={{ color: "#e87a55" }} />
            <h2 className="font-serif text-xl font-semibold" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
              Your Bag
            </h2>
            {totalItems > 0 && (
              <span className="badge px-2 py-0.5 rounded-full text-white ml-1" style={{ background: "#f5b8a0", fontSize: "0.65rem" }}>
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-full hover:bg-beige-100 transition-colors"
            aria-label="Close cart"
          >
            <X size={18} style={{ color: "#3d3530" }} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4" style={{ background: "#f8f3ec" }}>
                <ShoppingBag size={32} style={{ color: "#d4c4aa" }} />
              </div>
              <p className="font-serif text-lg mb-2" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>Your bag is empty</p>
              <p className="text-sm mb-6" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
                Add some beautiful handcrafted flowers to get started!
              </p>
              <Link
                to="/products"
                onClick={() => setIsOpen(false)}
                className="btn-primary px-6 py-2.5 rounded-full text-sm font-medium inline-flex items-center gap-2"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Shop Now <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.id}-${item.selectedColor}`} className="flex gap-3 bg-white rounded-2xl p-3" style={{ boxShadow: "0 2px 8px rgba(61,53,48,0.06)" }}>
                <Link to={`/products/${item.id}`} onClick={() => setIsOpen(false)}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/products/${item.id}`}
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-medium block mb-0.5 line-clamp-2"
                    style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs capitalize mb-2" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
                    Color: {item.selectedColor}
                  </p>
                  <div className="flex items-center justify-between">
                    {/* Qty controls */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateQty(item.id, item.selectedColor, item.quantity - 1)}
                        className="qty-btn"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-7 text-center text-sm font-medium" style={{ color: "#3d3530" }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.selectedColor, item.quantity + 1)}
                        className="qty-btn"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </span>
                      <button
                        onClick={() => removeItem(item.id, item.selectedColor)}
                        className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 size={13} style={{ color: "#e87878" }} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t" style={{ borderColor: "#e5d8c4", background: "white" }}>
            {/* Free shipping bar */}
            {totalPrice < 999 && (
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
                  <span>Add ₹{(999 - totalPrice).toLocaleString()} more for free shipping</span>
                  <span>{Math.round((totalPrice / 999) * 100)}%</span>
                </div>
                <div className="h-1.5 rounded-full" style={{ background: "#e5d8c4" }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((totalPrice / 999) * 100, 100)}%`, background: "linear-gradient(90deg,#f5b8a0,#c4b5e0)" }}
                  />
                </div>
              </div>
            )}
            {totalPrice >= 999 && (
              <div className="mb-4 flex items-center gap-2 text-xs" style={{ color: "#8c78bc", fontFamily: "Inter, sans-serif" }}>
                <span className="text-base">🎉</span> You qualify for free shipping!
              </div>
            )}

            {/* Subtotal */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>Subtotal</span>
              <span className="font-semibold text-lg" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>
                ₹{totalPrice.toLocaleString()}
              </span>
            </div>

            {/* Checkout button */}
            <Link
              to="/checkout"
              onClick={() => setIsOpen(false)}
              className="btn-primary w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 mb-2"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
            <button
              onClick={() => setIsOpen(false)}
              className="w-full py-2 text-sm text-center"
              style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
