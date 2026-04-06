import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, Check, CreditCard, Building2, Wallet, Smartphone, Lock, Package } from "lucide-react";
import { useCart } from "../context/CartContext";

const steps = ["Address", "Payment", "Review"];

export default function Checkout() {
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    cardName: "",
    upiId: "",
  });
  const [errors, setErrors] = useState({});

  const shipping = totalPrice >= 999 ? 0 : 99;
  const finalTotal = totalPrice + shipping;

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  }

  function validateAddress() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Full name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Valid email required";
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) errs.phone = "Valid 10-digit phone required";
    if (!form.address.trim()) errs.address = "Address is required";
    if (!form.city.trim()) errs.city = "City is required";
    if (!form.state.trim()) errs.state = "State is required";
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode)) errs.pincode = "Valid 6-digit pincode required";
    return errs;
  }

  function validatePayment() {
    const errs = {};
    if (paymentMethod === "card") {
      if (!form.cardNumber.trim()) errs.cardNumber = "Card number required";
      if (!form.cardExpiry.trim()) errs.cardExpiry = "Expiry required";
      if (!form.cardCvv.trim()) errs.cardCvv = "CVV required";
      if (!form.cardName.trim()) errs.cardName = "Name on card required";
    }
    if (paymentMethod === "upi") {
      if (!form.upiId.trim()) errs.upiId = "UPI ID required";
    }
    return errs;
  }

  function handleNext() {
    if (step === 0) {
      const errs = validateAddress();
      if (Object.keys(errs).length) { setErrors(errs); return; }
    }
    if (step === 1) {
      const errs = validatePayment();
      if (Object.keys(errs).length) { setErrors(errs); return; }
    }
    setStep((s) => s + 1);
  }

  function handlePlaceOrder() {
    setOrderPlaced(true);
    clearCart();
    setTimeout(() => navigate("/"), 4000);
  }

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-5xl mb-4">🛍️</p>
          <h2 className="text-xl font-bold mb-2" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>Your bag is empty</h2>
          <Link to="/products" className="btn-primary mt-4 px-6 py-3 rounded-full text-sm font-medium inline-block" style={{ fontFamily: "Inter, sans-serif" }}>
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-20" style={{ background: "#fdfbf7" }}>
        <div className="max-w-md w-full text-center animate-scale-in">
          <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "linear-gradient(135deg,#f5b8a0,#c4b5e0)" }}>
            <Check size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-3" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
            Order Placed! 🌸
          </h1>
          <p className="mb-2" style={{ color: "#5a4a43", fontFamily: "Inter, sans-serif" }}>
            Thank you, {form.name || "dear customer"}! Your handcrafted blooms are now being prepared with love.
          </p>
          <p className="text-sm mb-8" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
            A confirmation has been sent to {form.email || "your email"}. You'll be redirected shortly.
          </p>
          <div className="p-4 rounded-2xl mb-6" style={{ background: "#f8f3ec" }}>
            <div className="flex items-center gap-3">
              <Package size={20} style={{ color: "#e87a55" }} />
              <div className="text-left">
                <p className="text-sm font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Estimated Delivery</p>
                <p className="text-xs" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>5-7 business days</p>
              </div>
            </div>
          </div>
          <Link to="/products" className="btn-primary px-8 py-3.5 rounded-full text-sm font-semibold inline-block" style={{ fontFamily: "Inter, sans-serif" }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen py-10 px-4 sm:px-6 lg:px-8" style={{ background: "#fdfbf7" }}>
      <div className="max-w-5xl mx-auto">
        <Link to="/cart" className="inline-flex items-center gap-1.5 text-sm mb-8" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
          ← Back to Cart
        </Link>

        {/* Progress */}
        <div className="flex items-center justify-center mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300"
                  style={{
                    background: i < step ? "linear-gradient(135deg,#f5b8a0,#e87a55)" : i === step ? "linear-gradient(135deg,#f5b8a0,#e87a55)" : "#e5d8c4",
                    color: i <= step ? "white" : "#b8a48a",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {i < step ? <Check size={16} /> : i + 1}
                </div>
                <span className="text-xs mt-1.5 font-medium" style={{ color: i <= step ? "#3d3530" : "#b8a48a", fontFamily: "Inter, sans-serif" }}>
                  {s}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className="h-0.5 w-16 sm:w-24 mx-1 mb-5 transition-all duration-300"
                  style={{ background: i < step ? "linear-gradient(90deg,#f5b8a0,#e87a55)" : "#e5d8c4" }}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 sm:p-8" style={{ boxShadow: "0 4px 20px rgba(61,53,48,0.08)" }}>

              {/* Step 0: Address */}
              {step === 0 && (
                <div className="animate-fade-in">
                  <h2 className="text-2xl font-bold mb-6" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                    Delivery Address
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { field: "name", label: "Full Name", placeholder: "Priya Sharma", colSpan: true },
                      { field: "email", label: "Email Address", placeholder: "priya@example.com" },
                      { field: "phone", label: "Phone Number", placeholder: "9876543210" },
                      { field: "address", label: "Street Address", placeholder: "123, MG Road, Apartment 4B", colSpan: true },
                      { field: "city", label: "City", placeholder: "Mumbai" },
                      { field: "state", label: "State", placeholder: "Maharashtra" },
                      { field: "pincode", label: "PIN Code", placeholder: "400001" },
                    ].map(({ field, label, placeholder, colSpan }) => (
                      <div key={field} className={colSpan ? "sm:col-span-2" : ""}>
                        <label className="text-xs font-semibold block mb-1.5" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>
                          {label}
                        </label>
                        <input
                          type={field === "email" ? "email" : field === "phone" || field === "pincode" ? "tel" : "text"}
                          placeholder={placeholder}
                          value={form[field]}
                          onChange={(e) => update(field, e.target.value)}
                          className="input-field w-full px-3.5 py-3 rounded-xl text-sm"
                          style={{ fontFamily: "Inter, sans-serif" }}
                        />
                        {errors[field] && (
                          <p className="text-xs mt-1" style={{ color: "#e6344a", fontFamily: "Inter, sans-serif" }}>{errors[field]}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 1: Payment */}
              {step === 1 && (
                <div className="animate-fade-in">
                  <h2 className="text-2xl font-bold mb-6" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                    Payment Method
                  </h2>

                  {/* Payment options */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {[
                      { id: "card", icon: CreditCard, label: "Card" },
                      { id: "upi", icon: Smartphone, label: "UPI" },
                      { id: "netbanking", icon: Building2, label: "Net Banking" },
                      { id: "cod", icon: Wallet, label: "Cash on Delivery" },
                    ].map(({ id, icon: Icon, label }) => (
                      <button
                        key={id}
                        onClick={() => setPaymentMethod(id)}
                        className="flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all text-xs font-medium"
                        style={{
                          borderColor: paymentMethod === id ? "#f5b8a0" : "#e5d8c4",
                          background: paymentMethod === id ? "#fff5f0" : "white",
                          color: paymentMethod === id ? "#e87a55" : "#3d3530",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        <Icon size={20} style={{ color: paymentMethod === id ? "#e87a55" : "#b8a48a" }} />
                        {label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === "card" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-semibold block mb-1.5" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Card Number</label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          value={form.cardNumber}
                          onChange={(e) => update("cardNumber", e.target.value)}
                          className="input-field w-full px-3.5 py-3 rounded-xl text-sm"
                          style={{ fontFamily: "Inter, sans-serif" }}
                        />
                        {errors.cardNumber && <p className="text-xs mt-1" style={{ color: "#e6344a", fontFamily: "Inter, sans-serif" }}>{errors.cardNumber}</p>}
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-semibold block mb-1.5" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Expiry Date</label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            maxLength={5}
                            value={form.cardExpiry}
                            onChange={(e) => update("cardExpiry", e.target.value)}
                            className="input-field w-full px-3.5 py-3 rounded-xl text-sm"
                            style={{ fontFamily: "Inter, sans-serif" }}
                          />
                          {errors.cardExpiry && <p className="text-xs mt-1" style={{ color: "#e6344a", fontFamily: "Inter, sans-serif" }}>{errors.cardExpiry}</p>}
                        </div>
                        <div>
                          <label className="text-xs font-semibold block mb-1.5" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>CVV</label>
                          <input
                            type="password"
                            placeholder="•••"
                            maxLength={4}
                            value={form.cardCvv}
                            onChange={(e) => update("cardCvv", e.target.value)}
                            className="input-field w-full px-3.5 py-3 rounded-xl text-sm"
                            style={{ fontFamily: "Inter, sans-serif" }}
                          />
                          {errors.cardCvv && <p className="text-xs mt-1" style={{ color: "#e6344a", fontFamily: "Inter, sans-serif" }}>{errors.cardCvv}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-semibold block mb-1.5" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Name on Card</label>
                        <input
                          type="text"
                          placeholder="PRIYA SHARMA"
                          value={form.cardName}
                          onChange={(e) => update("cardName", e.target.value)}
                          className="input-field w-full px-3.5 py-3 rounded-xl text-sm"
                          style={{ fontFamily: "Inter, sans-serif" }}
                        />
                        {errors.cardName && <p className="text-xs mt-1" style={{ color: "#e6344a", fontFamily: "Inter, sans-serif" }}>{errors.cardName}</p>}
                      </div>
                    </div>
                  )}

                  {paymentMethod === "upi" && (
                    <div>
                      <label className="text-xs font-semibold block mb-1.5" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>UPI ID</label>
                      <input
                        type="text"
                        placeholder="yourname@paytm"
                        value={form.upiId}
                        onChange={(e) => update("upiId", e.target.value)}
                        className="input-field w-full px-3.5 py-3 rounded-xl text-sm"
                        style={{ fontFamily: "Inter, sans-serif" }}
                      />
                      {errors.upiId && <p className="text-xs mt-1" style={{ color: "#e6344a", fontFamily: "Inter, sans-serif" }}>{errors.upiId}</p>}
                    </div>
                  )}

                  {paymentMethod === "netbanking" && (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {["SBI", "HDFC", "ICICI", "Axis", "Kotak", "PNB", "Yes Bank", "BOB"].map((bank) => (
                        <button
                          key={bank}
                          className="p-3 rounded-xl border text-xs font-medium text-center transition-all hover:border-peach-300"
                          style={{ borderColor: "#e5d8c4", color: "#3d3530", fontFamily: "Inter, sans-serif" }}
                        >
                          {bank}
                        </button>
                      ))}
                    </div>
                  )}

                  {paymentMethod === "cod" && (
                    <div className="p-4 rounded-xl" style={{ background: "#f8f3ec" }}>
                      <p className="text-sm" style={{ color: "#5a4a43", fontFamily: "Inter, sans-serif" }}>
                        Pay when your handcrafted blooms arrive at your doorstep. Additional ₹50 COD charge applies.
                      </p>
                    </div>
                  )}

                  <div className="flex items-center gap-2 mt-4">
                    <Lock size={13} style={{ color: "#b8a48a" }} />
                    <span className="text-xs" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
                      Your payment information is encrypted and secure
                    </span>
                  </div>
                </div>
              )}

              {/* Step 2: Review */}
              {step === 2 && (
                <div className="animate-fade-in">
                  <h2 className="text-2xl font-bold mb-6" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                    Review Order
                  </h2>

                  {/* Address summary */}
                  <div className="p-4 rounded-xl mb-4" style={{ background: "#f8f3ec", border: "1px solid #e5d8c4" }}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-sm font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Delivering to</h3>
                      <button onClick={() => setStep(0)} className="text-xs" style={{ color: "#e87a55", fontFamily: "Inter, sans-serif" }}>Edit</button>
                    </div>
                    <p className="text-sm" style={{ color: "#5a4a43", fontFamily: "Inter, sans-serif" }}>
                      {form.name}, {form.address}, {form.city}, {form.state} - {form.pincode}
                    </p>
                  </div>

                  {/* Payment summary */}
                  <div className="p-4 rounded-xl mb-6" style={{ background: "#f8f3ec", border: "1px solid #e5d8c4" }}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-sm font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Payment via</h3>
                      <button onClick={() => setStep(1)} className="text-xs" style={{ color: "#e87a55", fontFamily: "Inter, sans-serif" }}>Edit</button>
                    </div>
                    <p className="text-sm capitalize" style={{ color: "#5a4a43", fontFamily: "Inter, sans-serif" }}>
                      {paymentMethod === "card" ? `Card ending in ${form.cardNumber.slice(-4) || "****"}` : paymentMethod === "upi" ? `UPI: ${form.upiId}` : paymentMethod}
                    </p>
                  </div>

                  {/* Items */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={`${item.id}-${item.selectedColor}`} className="flex gap-3 items-center">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>{item.name}</p>
                          <p className="text-xs" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>Qty: {item.quantity} · {item.selectedColor}</p>
                        </div>
                        <span className="text-sm font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>₹{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex gap-3 mt-8">
                {step > 0 && (
                  <button
                    onClick={() => setStep((s) => s - 1)}
                    className="btn-outline px-6 py-3 rounded-xl text-sm font-medium flex-1 sm:flex-none"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    ← Back
                  </button>
                )}
                {step < 2 ? (
                  <button
                    onClick={handleNext}
                    className="btn-primary flex-1 py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    Continue <ChevronRight size={16} />
                  </button>
                ) : (
                  <button
                    onClick={handlePlaceOrder}
                    className="btn-primary flex-1 py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    <Lock size={15} /> Place Order · ₹{finalTotal.toLocaleString()}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl p-5 sticky top-24" style={{ boxShadow: "0 4px 20px rgba(61,53,48,0.08)" }}>
              <h3 className="font-semibold mb-4" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                Order ({totalItems} items)
              </h3>
              <div className="space-y-2 mb-4">
                {items.map((item) => (
                  <div key={`${item.id}-${item.selectedColor}`} className="flex justify-between text-xs" style={{ color: "#5a4a43", fontFamily: "Inter, sans-serif" }}>
                    <span className="truncate mr-2">{item.name} × {item.quantity}</span>
                    <span className="shrink-0">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-3 space-y-2" style={{ borderColor: "#e5d8c4" }}>
                <div className="flex justify-between text-xs" style={{ color: "#5a4a43", fontFamily: "Inter, sans-serif" }}>
                  <span>Shipping</span>
                  <span style={{ color: shipping === 0 ? "#16a34a" : "#3d3530" }}>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between font-semibold" style={{ fontFamily: "Inter, sans-serif", color: "#3d3530" }}>
                  <span>Total</span>
                  <span>₹{finalTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
