import { CheckCircle, AlertCircle, X } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Toast() {
  const { toast, showToast } = useCart();

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] toast">
      <div
        className="flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-lg text-sm"
        style={{
          background: toast.type === "success" ? "#2d2520" : "#e6344a",
          color: "white",
          fontFamily: "Inter, sans-serif",
          minWidth: "240px",
          maxWidth: "360px",
        }}
      >
        {toast.type === "success" ? (
          <CheckCircle size={16} style={{ color: "#f5b8a0", shrink: 0 }} />
        ) : (
          <AlertCircle size={16} style={{ color: "white" }} />
        )}
        <span className="flex-1">{toast.message}</span>
        <button onClick={() => showToast(null)} className="shrink-0">
          <X size={14} style={{ color: "rgba(255,255,255,0.6)" }} />
        </button>
      </div>
    </div>
  );
}
