import { useState } from "react";
import { Mail, Phone, MapPin, Send, Check, ChevronDown, ChevronUp } from "lucide-react";
import { FaInstagram, FaFacebook } from "react-icons/fa";

const faqs = [
    {
        q: "How long does it take to make a custom order?",
        a: "Custom orders typically take 7–10 business days to craft, depending on complexity. Wedding bouquets may take up to 14 days. We'll confirm the timeline when you place your order.",
    },
    {
        q: "Can I choose my own colors and flowers?",
        a: "Absolutely! For custom orders, you can choose any combination of flower types, colors, and arrangement styles. Just fill out the contact form or message us on Instagram.",
    },
    {
        q: "Do you ship internationally?",
        a: "Yes! We ship worldwide. International shipping typically takes 10–18 business days. Shipping costs are calculated at checkout based on your location.",
    },
    {
        q: "How do I care for my crochet flowers?",
        a: "Simply dust them gently with a soft brush or cloth. Keep away from direct sunlight to preserve the color. Store in a cool, dry place when not displayed.",
    },
    {
        q: "Can I return or exchange my order?",
        a: "Since all our products are handmade to order, we don't accept returns for change of mind. However, if your item arrives damaged, please contact us within 48 hours with photos.",
    },
    {
        q: "Do you offer bulk orders for events or weddings?",
        a: "Yes! We love creating for weddings, corporate gifting, and events. Please contact us at least 3–4 weeks in advance for bulk orders to ensure availability.",
    },
];

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);

    function update(field, value) {
        setForm((f) => ({ ...f, [field]: value }));
        setErrors((e) => ({ ...e, [field]: "" }));
    }

    function validate() {
        const errs = {};
        if (!form.name.trim()) errs.name = "Name is required";
        if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Valid email required";
        if (!form.subject.trim()) errs.subject = "Subject is required";
        if (!form.message.trim() || form.message.length < 10) errs.message = "Message must be at least 10 characters";
        return errs;
    }

    function handleSubmit(e) {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setSubmitted(true);
    }

    return (
        <main style={{ background: "#fdfbf7" }}>
            {/* Header */}
            <section
                className="py-20 px-4 sm:px-6 lg:px-8 text-center"
                style={{ background: "linear-gradient(135deg,#fff5f0,#f8e8f5)" }}
            >
                <p className="text-xs tracking-[0.2em] uppercase mb-3 font-medium" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>Say Hello</p>
                <h1 className="text-4xl sm:text-5xl font-bold mb-4" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                    Let's Talk Blooms
                </h1>
                <p className="text-sm max-w-md mx-auto" style={{ color: "#7a6a60", fontFamily: "Inter, sans-serif" }}>
                    Have a question, a custom order in mind, or just want to share the love? We'd be delighted to hear from you.
                </p>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Contact Info */}
                    <div className="lg:col-span-1 space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold mb-6" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                                Get In Touch
                            </h2>
                            <div className="space-y-4">
                                {[
                                    { icon: Mail, label: "Email", value: "hello@inbetweenloops.com", href: "mailto:hello@inbetweenloops.com" },
                                    { icon: Phone, label: "Phone / WhatsApp", value: "+91 98765 43210", href: "tel:+919876543210" },
                                    { icon: MapPin, label: "Location", value: "Ships across India & worldwide", href: null },
                                ].map(({ icon: Icon, label, value, href }) => (
                                    <div key={label} className="flex gap-4 p-4 rounded-2xl bg-white" style={{ boxShadow: "0 2px 12px rgba(61,53,48,0.07)" }}>
                                        <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: "#fff5f0" }}>
                                            <Icon size={16} style={{ color: "#e87a55" }} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold mb-0.5" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>{label}</p>
                                            {href ? (
                                                <a href={href} className="text-sm hover:underline" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>{value}</a>
                                            ) : (
                                                <p className="text-sm" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>{value}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Social */}
                        <div>
                            <h3 className="text-base font-semibold mb-4" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>Follow Us</h3>
                            <div className="flex gap-3">
                                <a
                                    href="https://www.instagram.com/in.between.loops/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-105"
                                    style={{ background: "linear-gradient(135deg,#f58529,#dd2a7b)", color: "white", fontFamily: "Inter, sans-serif" }}
                                >
                                    <FaInstagram size={15} /> Instagram
                                </a>
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-105"
                                    style={{ background: "#1877f2", color: "white", fontFamily: "Inter, sans-serif" }}
                                >
                                    <FaFacebook size={15} /> Facebook
                                </a>
                            </div>
                        </div>

                        {/* Response time */}
                        <div className="p-4 rounded-2xl" style={{ background: "#f8f3ec", border: "1px solid #e5d8c4" }}>
                            <p className="text-sm font-semibold mb-1" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Response Time</p>
                            <p className="text-xs leading-relaxed" style={{ color: "#7a6a60", fontFamily: "Inter, sans-serif" }}>
                                We typically respond within 24 hours on business days. For urgent matters, WhatsApp us directly at +91 98765 43210.
                            </p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl p-6 sm:p-8" style={{ boxShadow: "0 4px 24px rgba(61,53,48,0.09)" }}>
                            {submitted ? (
                                <div className="text-center py-10 animate-scale-in">
                                    <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: "linear-gradient(135deg,#f5b8a0,#c4b5e0)" }}>
                                        <Check size={32} className="text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                                        Message Sent! 🌸
                                    </h3>
                                    <p className="text-sm mb-6" style={{ color: "#7a6a60", fontFamily: "Inter, sans-serif" }}>
                                        Thank you for reaching out, {form.name}! We'll get back to you at {form.email} within 24 hours.
                                    </p>
                                    <button
                                        onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                                        className="btn-outline px-6 py-2.5 rounded-full text-sm font-medium"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-2xl font-bold mb-6" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                                        Send Us a Message
                                    </h2>
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-xs font-semibold block mb-1.5" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>
                                                    Your Name <span style={{ color: "#e87a55" }}>*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="Priya Sharma"
                                                    value={form.name}
                                                    onChange={(e) => update("name", e.target.value)}
                                                    className="input-field w-full px-4 py-3 rounded-xl text-sm"
                                                    style={{ fontFamily: "Inter, sans-serif" }}
                                                />
                                                {errors.name && <p className="text-xs mt-1" style={{ color: "#e6344a", fontFamily: "Inter, sans-serif" }}>{errors.name}</p>}
                                            </div>
                                            <div>
                                                <label className="text-xs font-semibold block mb-1.5" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>
                                                    Email Address <span style={{ color: "#e87a55" }}>*</span>
                                                </label>
                                                <input
                                                    type="email"
                                                    placeholder="priya@example.com"
                                                    value={form.email}
                                                    onChange={(e) => update("email", e.target.value)}
                                                    className="input-field w-full px-4 py-3 rounded-xl text-sm"
                                                    style={{ fontFamily: "Inter, sans-serif" }}
                                                />
                                                {errors.email && <p className="text-xs mt-1" style={{ color: "#e6344a", fontFamily: "Inter, sans-serif" }}>{errors.email}</p>}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-xs font-semibold block mb-1.5" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>
                                                Subject <span style={{ color: "#e87a55" }}>*</span>
                                            </label>
                                            <select
                                                value={form.subject}
                                                onChange={(e) => update("subject", e.target.value)}
                                                className="input-field w-full px-4 py-3 rounded-xl text-sm appearance-none cursor-pointer"
                                                style={{ fontFamily: "Inter, sans-serif", color: form.subject ? "#3d3530" : "#b8a48a" }}
                                            >
                                                <option value="" disabled>Select a subject...</option>
                                                <option value="custom">Custom Order Enquiry</option>
                                                <option value="order">Order Enquiry</option>
                                                <option value="wedding">Wedding / Event Order</option>
                                                <option value="bulk">Bulk / Corporate Order</option>
                                                <option value="return">Return / Damage Claim</option>
                                                <option value="other">Other</option>
                                            </select>
                                            {errors.subject && <p className="text-xs mt-1" style={{ color: "#e6344a", fontFamily: "Inter, sans-serif" }}>{errors.subject}</p>}
                                        </div>

                                        <div>
                                            <label className="text-xs font-semibold block mb-1.5" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>
                                                Message <span style={{ color: "#e87a55" }}>*</span>
                                            </label>
                                            <textarea
                                                rows={5}
                                                placeholder="Tell us about your dream bouquet, your special occasion, or anything else on your mind..."
                                                value={form.message}
                                                onChange={(e) => update("message", e.target.value)}
                                                className="input-field w-full px-4 py-3 rounded-xl text-sm resize-none"
                                                style={{ fontFamily: "Inter, sans-serif" }}
                                            />
                                            {errors.message && <p className="text-xs mt-1" style={{ color: "#e6344a", fontFamily: "Inter, sans-serif" }}>{errors.message}</p>}
                                            <p className="text-xs mt-1 text-right" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
                                                {form.message.length} / 500
                                            </p>
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn-primary w-full py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                                            style={{ fontFamily: "Inter, sans-serif" }}
                                        >
                                            <Send size={16} /> Send Message
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div id="faq" className="mt-20">
                    <div className="text-center mb-10">
                        <p className="text-xs tracking-[0.2em] uppercase mb-3 font-medium" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>Common Questions</p>
                        <h2 className="text-3xl font-bold mb-4" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                            Frequently Asked Questions
                        </h2>
                        <div className="divider mx-auto" />
                    </div>

                    <div className="max-w-3xl mx-auto space-y-3">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-2xl overflow-hidden transition-all duration-200"
                                style={{ boxShadow: "0 2px 12px rgba(61,53,48,0.07)" }}
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between p-5 text-left"
                                >
                                    <span className="font-semibold pr-4 text-sm" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>
                                        {faq.q}
                                    </span>
                                    {openFaq === i ? (
                                        <ChevronUp size={18} style={{ color: "#e87a55", shrink: 0 }} />
                                    ) : (
                                        <ChevronDown size={18} style={{ color: "#b8a48a", shrink: 0 }} />
                                    )}
                                </button>
                                {openFaq === i && (
                                    <div className="px-5 pb-5 animate-fade-in">
                                        <p className="text-sm leading-relaxed" style={{ color: "#5a4a43", fontFamily: "Inter, sans-serif" }}>{faq.a}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
