import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Scissors, Package, Star } from "lucide-react";
import imgFounder from "../assets/The Bliss Kalaa at MAIMS.Handmade. Heartmade.From setting up our space to sharing our creations (1).webp";
import imgFounderAvatar from "../assets/founderImage.png";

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

const processSteps = [
  {
    step: "01",
    title: "Design & Conceptualise",
    desc: "Every creation starts with a sketch — the shape, color palette, and texture are carefully planned to bring a realistic yet artistic vision to life.",
    icon: "✏️",
  },
  {
    step: "02",
    title: "Yarn Selection",
    desc: "Only premium, soft yarns are chosen — mercerized cotton for lifelike sheen, plush acrylic for softness, and natural fibers for an organic touch.",
    icon: "🧶",
  },
  {
    step: "03",
    title: "Hand Crocheting",
    desc: "With patience and precision, each petal, leaf, and stem is crocheted by hand. A single rose can take over 2 hours to complete.",
    icon: "🪡",
  },
  {
    step: "04",
    title: "Shaping & Finishing",
    desc: "Petals are shaped, stems are wrapped, and bouquets are assembled with an eye for natural beauty. Every detail is inspected with care.",
    icon: "🌸",
  },
  {
    step: "05",
    title: "Gift Wrapping",
    desc: "Your bloom is nestled in tissue paper, wrapped in kraft or blush packaging, and tied with a satin ribbon — gift-ready from the very start.",
    icon: "🎁",
  },
  {
    step: "06",
    title: "Shipped With Love",
    desc: "Every order is packed securely and sent with a handwritten note and care instructions. Blooms that travel safely and arrive beautifully.",
    icon: "📦",
  },
];

const values = [
  { icon: Heart, title: "Made With Heart", desc: "Every piece carries the warmth of hands that made it with love and intention." },
  { icon: Scissors, title: "True Craft", desc: "We honor the tradition of handmade artistry in every loop and every stitch." },
  { icon: Package, title: "Zero Waste", desc: "We use eco-friendly materials and minimal, recyclable packaging to care for our planet." },
  { icon: Star, title: "Lasting Beauty", desc: "Our blooms never wilt, never fade — they're a forever reminder of a beautiful moment." },
];

export default function About() {
  const [heroRef, heroInView] = useInView(0.1);
  const [processRef, processInView] = useInView(0.1);
  const [valuesRef, valuesInView] = useInView(0.1);

  return (
    <main style={{ background: "#fdfbf7" }}>
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{ background: "linear-gradient(135deg,#fff5f0 0%,#f8e8f5 50%,#e8f0f8 100%)" }}
      >
        <div className="absolute inset-0 opacity-5 text-9xl flex items-center justify-center pointer-events-none" style={{ fontSize: "300px", color: "#f5b8a0" }}>
          ✿
        </div>
        <div className="max-w-3xl mx-auto text-center relative">
          <div className={`transition-all duration-700 ${heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="text-xs tracking-[0.2em] uppercase mb-4 font-medium" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>Our Story</p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
              Blooms Born from<br />
              <em style={{ color: "#e87a55" }}>Passion & Thread</em>
            </h1>
            <p className="text-base leading-relaxed" style={{ color: "#7a6a60", fontFamily: "Inter, sans-serif" }}>
              In Between Loops is more than a shop — it's a love letter to the timeless art of crochet, and to flowers that last forever.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          <div className="relative">
            <div className="rounded-3xl overflow-hidden aspect-[4/5]" style={{ boxShadow: "0 20px 60px rgba(61,53,48,0.12)" }}>
              <img
                src={imgFounder}
                alt="Founder crafting crochet flowers"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white rounded-2xl p-4 shadow-xl" style={{ boxShadow: "0 8px 24px rgba(61,53,48,0.12)" }}>
              <p className="text-3xl font-bold" style={{ color: "#e87a55", fontFamily: "'Playfair Display', serif" }}>500+</p>
              <p className="text-xs font-medium" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Happy Customers</p>
            </div>
            <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-white rounded-2xl p-4 shadow-xl" style={{ boxShadow: "0 8px 24px rgba(61,53,48,0.12)" }}>
              <p className="text-3xl font-bold" style={{ color: "#c4b5e0", fontFamily: "'Playfair Display', serif" }}>2+</p>
              <p className="text-xs font-medium" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Years Crafting</p>
            </div>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] uppercase mb-4 font-medium" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>The Beginning</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-snug" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
              A Quiet Afternoon &<br />A Crochet Hook
            </h2>
            <div className="space-y-4 text-sm leading-relaxed" style={{ color: "#5a4a43", fontFamily: "Inter, sans-serif" }}>
              <p>
                It all began on a rainy afternoon in 2022. With nothing but a crochet hook, some yarn, and a YouTube tutorial, I set out to make my first flower — a simple rose. It came out lopsided and crooked, but I was completely smitten.
              </p>
              <p>
                What started as a hobby to fill quiet evenings grew into an obsession. I began gifting these handmade blooms to friends and family. Their joy — the way eyes lit up when they realised the flowers would <em>never wilt</em> — that became my driving force.
              </p>
              <p>
                In Between Loops was born from that simple truth: that something made slowly, with full attention and care, carries a kind of magic that no factory flower can replicate.
              </p>
              <p>
                Today, every bouquet we craft carries that same spirit — handmade, heartfelt, and here to last forever.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-beige-200">
                <img src={imgFounderAvatar} alt="Founder" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Founder, In Between Loops</p>
                <p className="text-xs" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>Crafter · Dreamer · Flower Enthusiast</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        ref={valuesRef}
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ background: "#f8f3ec" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className={`text-center mb-12 transition-all duration-700 ${valuesInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="text-xs tracking-[0.2em] uppercase mb-3 font-medium" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>What We Believe</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
              Our Values
            </h2>
            <div className="divider mx-auto" />
          </div>
          <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 ${valuesInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {values.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 text-center"
                style={{ boxShadow: "0 4px 20px rgba(61,53,48,0.07)", transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "linear-gradient(135deg,#fff5f0,#f8e8f5)" }}>
                  <Icon size={22} style={{ color: "#e87a55" }} />
                </div>
                <h3 className="font-bold mb-2" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#7a6a60", fontFamily: "Inter, sans-serif" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section ref={processRef} id="process" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className={`text-center mb-14 transition-all duration-700 ${processInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs tracking-[0.2em] uppercase mb-3 font-medium" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>Behind the Scenes</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
            From Thread to Bloom
          </h2>
          <p className="text-sm max-w-xl mx-auto" style={{ color: "#7a6a60", fontFamily: "Inter, sans-serif" }}>
            Every flower goes through a loving process before it reaches your hands. Here's a glimpse into how the magic happens.
          </p>
          <div className="divider mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((step, i) => (
            <div
              key={step.step}
              className={`relative p-6 rounded-2xl bg-white transition-all duration-700 ${processInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ boxShadow: "0 4px 20px rgba(61,53,48,0.07)", transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-3xl mb-3">{step.icon}</div>
              <span className="text-xs font-bold tracking-widest" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>
                STEP {step.step}
              </span>
              <h3 className="text-lg font-bold mt-1 mb-2" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#7a6a60", fontFamily: "Inter, sans-serif" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ background: "linear-gradient(135deg,#2d2520,#3d3530)" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {[
            { value: "500+", label: "Happy Customers" },
            { value: "1200+", label: "Blooms Crafted" },
            { value: "100%", label: "Handmade" },
            { value: "∞", label: "Lasting Memories" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl sm:text-4xl font-bold mb-1" style={{ color: "#f5b8a0", fontFamily: "'Playfair Display', serif" }}>
                {value}
              </p>
              <p className="text-sm" style={{ color: "#a09080", fontFamily: "Inter, sans-serif" }}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-5" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
          Ready to Own a Bloom That Lasts Forever?
        </h2>
        <p className="mb-8 text-sm leading-relaxed" style={{ color: "#7a6a60", fontFamily: "Inter, sans-serif" }}>
          Browse our full collection or reach out for a custom order. Every flower is made with you in mind.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            to="/products"
            className="btn-primary px-8 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Shop the Collection <ArrowRight size={16} />
          </Link>
          <Link
            to="/contact"
            className="btn-outline px-8 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
