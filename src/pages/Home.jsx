import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import imgBouquet from "../assets/Crochet_bouquet.jpg";
import imgSingle from "../assets/white_single_flower.webp";
import imgCustom from "../assets/custom_crochet.webp";
import imgGift from "../assets/crochet_gift.webp";
import imgHero2 from "../assets/top-view-crochet-plush-still-life.jpg";
import imgHero1 from "../assets/top-view-crochet-set-with-yarn-copy-space.jpg";
import imgOurStory from "../assets/The Bliss Kalaa at MAIMS.Handmade. Heartmade.From setting up our space to sharing our creations.webp";
import imgHero3 from "../assets/karina-l-BjGpLKlDKJA-unsplash.jpg";
import {
    ArrowRight,
    Star,
    Heart,
    Package,
    Truck,
    RefreshCw,
    Scissors,
    ChevronLeft,
    ChevronRight,
    UserRound,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import ProductCard from "../components/ProductCard";
import { products, testimonials, galleryImages, categories } from "../data/products";

// Intersection Observer hook for scroll animations
function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [threshold]);
    return [ref, inView];
}

const categoryCards = [
    {
        id: "bouquets",
        label: "Bouquets",
        description: "Curated arrangements of handcrafted blooms",
        image: imgBouquet,
        count: products.filter((p) => p.category === "bouquets").length,
        gradient: "from-peach-100 to-peach-200",
    },
    {
        id: "single",
        label: "Single Flowers",
        description: "Perfect petals crafted individually",
        image: imgSingle,
        count: products.filter((p) => p.category === "single").length,
        gradient: "from-lavender-100 to-lavender-200",
    },
    {
        id: "custom",
        label: "Custom Orders",
        description: "Your vision, our craft",
        image: imgCustom,
        count: products.filter((p) => p.category === "custom").length,
        gradient: "from-beige-100 to-beige-200",
    },
    {
        id: "sets",
        label: "Gift Sets",
        description: "Thoughtfully packaged for gifting",
        image: imgGift,
        count: products.filter((p) => p.category === "sets").length,
        gradient: "from-rose-50 to-peach-100",
    },
];

const features = [
    { icon: Scissors, title: "Handcrafted", desc: "Each piece lovingly made by hand" },
    { icon: Package, title: "Gift Ready", desc: "Beautifully packaged for gifting" },
    { icon: Truck, title: "Pan India Delivery", desc: "Ships across India & worldwide" },
    { icon: RefreshCw, title: "Lasts Forever", desc: "No wilting, no watering needed" },
];

export default function Home() {
    const [heroIdx, setHeroIdx] = useState(0);
    const [testimonialIdx, setTestimonialIdx] = useState(0);
    const featuredProducts = products.filter((p) => p.tags.includes("bestseller") || p.rating >= 4.9).slice(0, 8);

    const [featRef, featInView] = useInView();
    const [catRef, catInView] = useInView();
    const [testiRef, testiInView] = useInView();
    const [galleryRef, galleryInView] = useInView();

    const heroImages = [
        {
            src: imgHero1,
            tagline: "Handcrafted Blooms That Last Forever",
            sub: "Every petal tells a story. Every loop holds a memory.",
        },
        {
            src: imgHero2,
            tagline: "Give a Gift That Never Wilts",
            sub: "Our crochet flowers stay as beautiful as the day you received them.",
        },
        {
            src: imgHero3,
            tagline: "Crafted With Love, One Loop at a Time",
            sub: "Handmade in India. Shipped with care to the world.",
        },
    ];

    useEffect(() => {
        const t = setInterval(() => setHeroIdx((i) => (i + 1) % heroImages.length), 5000);
        return () => clearInterval(t);
    }, []);

    return (
        <main>
            {/* ── HERO ── */}
            <section className="relative h-[50vh] min-h-[520px] overflow-hidden">
                {heroImages.map((img, idx) => (
                    <div
                        key={idx}
                        className="absolute inset-0 transition-opacity duration-1000"
                        style={{ opacity: idx === heroIdx ? 1 : 0 }}
                    >
                        <img src={img.src} alt="Hero" className="w-full h-full object-cover" />
                        <div
                            className="absolute inset-0"
                            style={{ background: "linear-gradient(120deg,rgba(45,37,32,0.62) 0%,rgba(45,37,32,0.25) 60%,rgba(45,37,32,0.05) 100%)" }}
                        />
                    </div>
                ))}

                {/* Hero Content */}
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-14 sm:px-12 lg:px-8 w-full">
                        <div className="max-w-xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-xs font-medium" style={{ background: "rgba(245,184,160,0.2)", border: "1px solid rgba(245,184,160,0.35)", color: "#fdd0b8", backdropFilter: "blur(8px)" }}>
                                <span className="w-1.5 h-1.5 rounded-full bg-peach-300 animate-pulse-soft" style={{ background: "#f5b8a0" }} />
                                Handmade with love in India
                            </div>
                            <h1
                                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5 text-white animate-fade-in-up"
                                style={{ fontFamily: "'Playfair Display', serif" }}
                            >
                                {heroImages[heroIdx].tagline}
                            </h1>
                            <p
                                className="text-base sm:text-lg mb-8 animate-fade-in-up delay-200"
                                style={{ color: "rgba(255,255,255,0.82)", fontFamily: "Inter, sans-serif", lineHeight: 1.7 }}
                            >
                                {heroImages[heroIdx].sub}
                            </p>
                            <div className="flex flex-wrap gap-3 animate-fade-in-up delay-300">
                                <Link
                                    to="/products"
                                    className="btn-primary px-7 py-3.5 rounded-full font-semibold text-sm inline-flex items-center gap-2"
                                    style={{ fontFamily: "Inter, sans-serif" }}
                                >
                                    Shop the Collection <ArrowRight size={16} />
                                </Link>
                                <Link
                                    to="/products?category=custom"
                                    className="px-7 py-3.5 rounded-full font-semibold text-sm inline-flex items-center gap-2 transition-all"
                                    style={{
                                        background: "rgba(255,255,255,0.12)",
                                        border: "1.5px solid rgba(255,255,255,0.3)",
                                        color: "white",
                                        backdropFilter: "blur(8px)",
                                        fontFamily: "Inter, sans-serif",
                                    }}
                                >
                                    Custom Orders
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Prev / Next arrows */}
                <button
                    onClick={() => setHeroIdx((i) => (i - 1 + heroImages.length) % heroImages.length)}
                    className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-10 w-7 h-7 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all hover:scale-110"
                    style={{ background: "rgba(255,255,255,0.15)", border: "1.5px solid rgba(255,255,255,0.3)", backdropFilter: "blur(8px)" }}
                    aria-label="Previous slide"
                >
                    <ChevronLeft size={14} className="text-white sm:hidden" />
                    <ChevronLeft size={20} className="text-white hidden sm:block" />
                </button>
                <button
                    onClick={() => setHeroIdx((i) => (i + 1) % heroImages.length)}
                    className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-10 w-7 h-7 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all hover:scale-110"
                    style={{ background: "rgba(255,255,255,0.15)", border: "1.5px solid rgba(255,255,255,0.3)", backdropFilter: "blur(8px)" }}
                    aria-label="Next slide"
                >
                    <ChevronRight size={14} className="text-white sm:hidden" />
                    <ChevronRight size={20} className="text-white hidden sm:block" />
                </button>

                {/* Hero Indicators */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                    {heroImages.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setHeroIdx(idx)}
                            className="rounded-full transition-all duration-300"
                            style={{
                                width: idx === heroIdx ? "24px" : "8px",
                                height: "8px",
                                background: idx === heroIdx ? "#f5b8a0" : "rgba(255,255,255,0.45)",
                            }}
                            aria-label={`Slide ${idx + 1}`}
                        />
                    ))}
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 right-8 hidden lg:flex flex-col items-center gap-1.5 text-xs" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "Inter, sans-serif" }}>
                    <span style={{ writingMode: "vertical-rl", letterSpacing: "0.1em" }}>Scroll</span>
                    <div className="w-px h-12" style={{ background: "rgba(255,255,255,0.25)" }} />
                </div>
            </section>

            {/* ── FEATURES BAR ── */}
            <section className="mt-10 mx-4 sm:mx-6 lg:mx-8 rounded-2xl" style={{ background: "white", border: "1px solid #f0e8d8", boxShadow: "0 4px 24px rgba(61,53,48,0.08)" }}>
                <div className="max-w-7xl mx-auto px-6 sm:px-8 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map(({ icon: Icon, title, desc }) => (
                        <div key={title} className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: "#fff5f0" }}>
                                <Icon size={18} style={{ color: "#e87a55" }} />
                            </div>
                            <div>
                                <p className="text-sm font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>{title}</p>
                                <p className="text-xs" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>{desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── CATEGORIES ── */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" ref={catRef}>
                <div className={`text-center mb-12 transition-all duration-700 ${catInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                    <p className="text-xs tracking-[0.2em] uppercase mb-3 font-medium" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>Explore</p>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                        Shop by Category
                    </h2>
                    <div className="divider mx-auto" />
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {categoryCards.map((cat, i) => (
                        <Link
                            to={`/products?category=${cat.id}`}
                            key={cat.id}
                            className={`group relative overflow-hidden rounded-2xl aspect-[3/4] transition-all duration-700 ${catInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                            style={{ transitionDelay: `${i * 100}ms`, boxShadow: "0 4px 20px rgba(61,53,48,0.1)" }}
                        >
                            <img src={cat.image} alt={cat.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                            <div className="absolute inset-0" style={{ background: "linear-gradient(0deg,rgba(45,37,32,0.7) 0%,rgba(45,37,32,0.15) 60%,transparent 100%)" }} />
                            <div className="absolute bottom-0 left-0 right-0 p-5">
                                <p className="text-xs mb-1 font-medium" style={{ color: "rgba(255,255,255,0.65)", fontFamily: "Inter, sans-serif", letterSpacing: "0.08em" }}>
                                    {cat.count} items
                                </p>
                                <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                                    {cat.label}
                                </h3>
                                <p className="text-xs text-white/70 mb-3" style={{ fontFamily: "Inter, sans-serif" }}>{cat.description}</p>
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full" style={{ background: "rgba(245,184,160,0.25)", color: "#fdd0b8", backdropFilter: "blur(8px)", border: "1px solid rgba(245,184,160,0.3)" }}>
                                    Explore <ArrowRight size={12} />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* ── FEATURED PRODUCTS ── */}
            <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: "#f8f3ec" }} ref={featRef}>
                <div className="max-w-7xl mx-auto">
                    <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 transition-all duration-700 ${featInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                        <div>
                            <p className="text-xs tracking-[0.2em] uppercase mb-2 font-medium" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>Handpicked</p>
                            <h2 className="text-3xl sm:text-4xl font-bold mb-2" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                                Featured Blooms
                            </h2>
                            <div className="divider" />
                        </div>
                        <Link
                            to="/products"
                            className="mt-4 sm:mt-0 btn-outline px-6 py-2.5 rounded-full text-sm font-medium inline-flex items-center gap-2"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            View All <ArrowRight size={14} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {featuredProducts.map((product, i) => (
                            <div
                                key={product.id}
                                className={`transition-all duration-700 ${featInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                                style={{ transitionDelay: `${i * 80}ms` }}
                            >
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── ABOUT BANNER ── */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="rounded-3xl overflow-hidden grid lg:grid-cols-2" style={{ background: "linear-gradient(135deg,#fff5f0,#f8e8f5)", border: "1px solid #f0e0e8" }}>
                    <div className="p-10 lg:p-16 flex flex-col justify-center">
                        <p className="text-xs tracking-[0.2em] uppercase mb-4 font-medium" style={{ color: "#c4b5e0", fontFamily: "Inter, sans-serif" }}>Our Story</p>
                        <h2 className="text-3xl sm:text-4xl font-bold mb-5 leading-snug" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                            Every Stitch is a Labour of Love
                        </h2>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "#7a6a60", fontFamily: "Inter, sans-serif" }}>
                            In Between Loops was born from a quiet afternoon, a crochet hook, and a dream to create flowers that would outlast any season. What started as a hobby turned into a passion — and now, we pour our hearts into every petal, every loop, every bloom.
                        </p>
                        <p className="text-sm leading-relaxed mb-8" style={{ color: "#7a6a60", fontFamily: "Inter, sans-serif" }}>
                            Each flower is handcrafted from premium yarn, designed to look beautiful and last forever. No watering, no wilting — just everlasting beauty.
                        </p>
                        <Link
                            to="/about"
                            className="btn-outline px-6 py-2.5 rounded-full text-sm font-medium inline-flex items-center gap-2 self-start"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Read Our Story <ArrowRight size={14} />
                        </Link>
                    </div>
                    <div className="relative h-64 lg:h-auto">
                        <img
                            src={imgOurStory}
                            alt="Craftsmanship"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,rgba(255,245,240,0.2),transparent)" }} />
                    </div>
                </div>
            </section>

            {/* ── TESTIMONIALS ── */}
            <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: "#fdfbf7" }} ref={testiRef}>
                <div className="max-w-7xl mx-auto">
                    <div className={`text-center mb-12 transition-all duration-700 ${testiInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                        <p className="text-xs tracking-[0.2em] uppercase mb-3 font-medium" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>Love Notes</p>
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                            What Our Customers Say
                        </h2>
                        <div className="divider mx-auto" />
                    </div>

                    <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 ${testiInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                        {testimonials.map((t, i) => (
                            <div
                                key={t.id}
                                className="testimonial-card rounded-2xl p-6 bg-white"
                                style={{ boxShadow: "0 4px 20px rgba(61,53,48,0.07)", transitionDelay: `${i * 100}ms` }}
                            >
                                {/* Stars */}
                                <div className="flex gap-0.5 mb-4">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <Star
                                            key={s}
                                            size={14}
                                            style={{ fill: "#f0997a", color: "#f0997a" }}
                                        />
                                    ))}
                                </div>
                                <p className="text-sm leading-relaxed mb-5 line-clamp-3" style={{ color: "#5a4a43", fontFamily: "Inter, sans-serif" }}>
                                    "{t.text}"
                                </p>
                                <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: "#f0e8d8" }}>
                                    <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "#2d2520" }}>
                                        <UserRound size={18} color="white" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>{t.name}</p>
                                        <p className="text-xs" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>{t.location}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── INSTAGRAM GALLERY ── */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" ref={galleryRef}>
                <div className={`text-center mb-12 transition-all duration-700 ${galleryInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <FaInstagram size={18} style={{ color: "#c4b5e0" }} />
                        <p className="text-xs tracking-[0.2em] font-medium" style={{ color: "#c4b5e0", fontFamily: "Inter, sans-serif" }}>@in.between.loops</p>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                        As Seen on Instagram
                    </h2>
                    <div className="divider mx-auto" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
                    {galleryImages.map((img, i) => (
                        <a
                            href="https://www.instagram.com/in.between.loops/"
                            target="_blank"
                            rel="noopener noreferrer"
                            key={img.id}
                            className={`gallery-item rounded-xl overflow-hidden aspect-square transition-all duration-700 ${galleryInView ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                            style={{ transitionDelay: `${i * 80}ms` }}
                        >
                            <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" />
                            <div className="gallery-item-overlay absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100" style={{ background: "rgba(45,37,32,0.35)" }}>
                                <Heart size={16} className="text-white" style={{ fill: "white" }} />
                                <span className="text-xs text-white font-medium" style={{ fontFamily: "Inter, sans-serif" }}>{img.likes}</span>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="text-center mt-8">
                    <a
                        href="https://www.instagram.com/in.between.loops/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline px-8 py-3 rounded-full text-sm font-medium inline-flex items-center gap-2"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        <FaInstagram size={15} /> Follow on Instagram
                    </a>
                </div>
            </section>

            {/* ── CTA BANNER ── */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ background: "linear-gradient(135deg,#f5b8a0 0%,#c4b5e0 100%)" }}>
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-8 left-16 text-8xl">✿</div>
                    <div className="absolute top-16 right-24 text-6xl">✾</div>
                    <div className="absolute bottom-8 left-1/3 text-7xl">❀</div>
                </div>
                <div className="relative max-w-2xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                        Have Something Special in Mind?
                    </h2>
                    <p className="text-white/85 mb-8 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                        We create custom orders for weddings, birthdays, anniversaries, and every special moment in between. Let's bring your dream bloom to life.
                    </p>
                    <Link
                        to="/products?category=custom"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm transition-all hover:scale-105"
                        style={{ background: "white", color: "#e87a55", fontFamily: "Inter, sans-serif", boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}
                    >
                        Request a Custom Order <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
