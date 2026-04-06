import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Heart } from "lucide-react";
import logo from "../assets/logo.jpg";
import { FaInstagram, FaFacebook } from "react-icons/fa";

export default function Footer() {
    return (
        <footer style={{ background: "#2d2520", color: "#d4c4aa" }} className="font-sans">
            {/* Top Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {/* Brand */}
                <div className="lg:col-span-1">
                    <Link to="/" className="flex items-center gap-2 mb-4">
                        <img src={logo} alt="In Between Loops" className="w-10 h-10 rounded-full object-cover" style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.25)" }} />
                        <div>
                            <span className="font-serif text-lg font-semibold block text-white" style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}>
                                In Between
                            </span>
                            <span className="text-xs tracking-widest uppercase" style={{ color: "#b8a48a" }}>Loops</span>
                        </div>
                    </Link>
                    <p className="text-sm leading-relaxed mb-5" style={{ color: "#a09080", fontFamily: "Inter, sans-serif" }}>
                        Handcrafted crochet flowers made with love, one loop at a time. Every bloom tells a story that lasts forever.
                    </p>
                    <div className="flex gap-3">
                        <a
                            href="https://www.instagram.com/in.between.loops/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                            style={{ background: "rgba(255,255,255,0.08)" }}
                            aria-label="Instagram"
                        >
                            <FaInstagram size={16} style={{ color: "#f5b8a0" }} />
                        </a>
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                            style={{ background: "rgba(255,255,255,0.08)" }}
                            aria-label="Facebook"
                        >
                            <FaFacebook size={16} style={{ color: "#f5b8a0" }} />
                        </a>
                        <a
                            href="mailto:hello@inbetweenloops.com"
                            className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                            style={{ background: "rgba(255,255,255,0.08)" }}
                            aria-label="Email"
                        >
                            <Mail size={16} style={{ color: "#f5b8a0" }} />
                        </a>
                    </div>
                </div>

                {/* Shop */}
                <div>
                    <h4 className="text-sm font-semibold mb-4 tracking-wider uppercase" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>Shop</h4>
                    <ul className="space-y-2.5">
                        {[
                            { to: "/products?category=bouquets", label: "Bouquets" },
                            { to: "/products?category=single", label: "Single Flowers" },
                            { to: "/products?category=custom", label: "Custom Orders" },
                            { to: "/products?category=sets", label: "Gift Sets" },
                            { to: "/products", label: "All Products" },
                        ].map((link) => (
                            <li key={link.to}>
                                <Link
                                    to={link.to}
                                    className="text-sm transition-colors hover:text-peach-300"
                                    style={{ color: "#a09080", fontFamily: "Inter, sans-serif" }}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Info */}
                <div>
                    <h4 className="text-sm font-semibold mb-4 tracking-wider uppercase" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>Information</h4>
                    <ul className="space-y-2.5">
                        {[
                            { to: "/about", label: "Our Story" },
                            { to: "/contact", label: "Contact Us" },
                            { to: "/about#process", label: "Our Process" },
                            { to: "/contact#faq", label: "FAQs" },
                        ].map((link) => (
                            <li key={link.to}>
                                <Link
                                    to={link.to}
                                    className="text-sm transition-colors hover:text-peach-300"
                                    style={{ color: "#a09080", fontFamily: "Inter, sans-serif" }}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="text-sm font-semibold mb-4 tracking-wider uppercase" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>Get In Touch</h4>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-2.5">
                            <Mail size={15} className="mt-0.5 shrink-0" style={{ color: "#f5b8a0" }} />
                            <span className="text-sm" style={{ color: "#a09080" }}>hello@inbetweenloops.com</span>
                        </li>
                        <li className="flex items-start gap-2.5">
                            <Phone size={15} className="mt-0.5 shrink-0" style={{ color: "#f5b8a0" }} />
                            <span className="text-sm" style={{ color: "#a09080" }}>+91 98765 43210</span>
                        </li>
                        <li className="flex items-start gap-2.5">
                            <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: "#f5b8a0" }} />
                            <span className="text-sm" style={{ color: "#a09080" }}>Ships across India &amp; worldwide</span>
                        </li>
                    </ul>
                    <div className="mt-5 p-3 rounded-xl text-sm" style={{ background: "rgba(245,184,160,0.1)", border: "1px solid rgba(245,184,160,0.15)" }}>
                        <p style={{ color: "#c4b5e0", fontFamily: "Inter, sans-serif" }}>
                            Custom orders take <strong style={{ color: "#f5b8a0" }}>7-10 days</strong> to craft with care.
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p className="text-xs" style={{ color: "#6b5a50", fontFamily: "Inter, sans-serif" }}>
                        © {new Date().getFullYear()} In Between Loops. All rights reserved.
                    </p>
                    <p className="text-xs flex items-center gap-1" style={{ color: "#6b5a50", fontFamily: "Inter, sans-serif" }}>
                        Made with <Heart size={11} style={{ color: "#f5b8a0" }} className="inline" /> by hand, loop by loop
                    </p>
                </div>
            </div>
        </footer>
    );
}
