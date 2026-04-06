import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, ChevronDown, Search, Grid2x2, LayoutList } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products, categories, colors } from "../data/products";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "newest", label: "Newest" },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(searchParams.get("category") || "all");
  const [selectedColors, setSelectedColors] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState("");
  const [gridCols, setGridCols] = useState(3);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  function toggleColor(colorId) {
    setSelectedColors((prev) =>
      prev.includes(colorId) ? prev.filter((c) => c !== colorId) : [...prev, colorId]
    );
  }

  const filtered = useMemo(() => {
    let result = [...products];

    // Category
    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    // Colors
    if (selectedColors.length > 0) {
      result = result.filter((p) =>
        p.colors.some((c) => selectedColors.includes(c))
      );
    }

    // Price
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        result.sort((a, b) => (b.tags.includes("bestseller") ? 1 : 0) - (a.tags.includes("bestseller") ? 1 : 0));
    }

    return result;
  }, [activeCategory, search, selectedColors, priceRange, sort]);

  const activeFiltersCount =
    (activeCategory !== "all" ? 1 : 0) +
    selectedColors.length +
    (priceRange[0] > 0 || priceRange[1] < 5000 ? 1 : 0);

  function clearFilters() {
    setActiveCategory("all");
    setSelectedColors([]);
    setPriceRange([0, 5000]);
    setSearch("");
    setSearchParams({});
  }

  return (
    <main className="min-h-screen" style={{ background: "#fdfbf7" }}>
      {/* Page Header */}
      <div className="py-12 px-4 sm:px-6 lg:px-8 text-center" style={{ background: "linear-gradient(180deg,#f8f3ec,#fdfbf7)" }}>
        <p className="text-xs tracking-[0.2em] uppercase mb-3 font-medium" style={{ color: "#f5b8a0", fontFamily: "Inter, sans-serif" }}>Our Collection</p>
        <h1 className="text-4xl font-bold mb-2" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>
          All Products
        </h1>
        <p className="text-sm" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
          {filtered.length} handcrafted pieces, made with love
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide" style={{ scrollbarWidth: "none" }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                if (cat.id !== "all") setSearchParams({ category: cat.id });
                else setSearchParams({});
              }}
              className="shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                background: activeCategory === cat.id ? "linear-gradient(135deg,#f5b8a0,#e87a55)" : "white",
                color: activeCategory === cat.id ? "white" : "#3d3530",
                border: activeCategory === cat.id ? "none" : "1.5px solid #e5d8c4",
                fontFamily: "Inter, sans-serif",
                boxShadow: activeCategory === cat.id ? "0 4px 12px rgba(232,122,85,0.3)" : "none",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {/* Search */}
            <div className="relative flex-1 max-w-xs">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#b8a48a" }} />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field w-full pl-9 pr-3 py-2 rounded-xl text-sm"
                style={{ fontFamily: "Inter, sans-serif" }}
              />
            </div>

            {/* Filter button */}
            <button
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium relative transition-all"
              style={{
                border: "1.5px solid #e5d8c4",
                color: "#3d3530",
                background: "white",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <SlidersHorizontal size={15} />
              <span className="hidden sm:inline">Filters</span>
              {activeFiltersCount > 0 && (
                <span className="badge w-5 h-5 rounded-full text-white flex items-center justify-center absolute -top-1.5 -right-1.5" style={{ background: "#e87a55", fontSize: "0.6rem" }}>
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Grid toggle */}
            <div className="hidden sm:flex items-center gap-1 p-1 rounded-lg" style={{ background: "white", border: "1.5px solid #e5d8c4" }}>
              {[2, 3, 4].map((cols) => (
                <button
                  key={cols}
                  onClick={() => setGridCols(cols)}
                  className="w-7 h-7 rounded-md flex items-center justify-center transition-all"
                  style={{
                    background: gridCols === cols ? "#f5b8a0" : "transparent",
                    color: gridCols === cols ? "white" : "#b8a48a",
                  }}
                  aria-label={`${cols} columns`}
                >
                  <span className="text-xs font-bold">{cols}</span>
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2 rounded-xl text-sm bg-white cursor-pointer"
                style={{ border: "1.5px solid #e5d8c4", color: "#3d3530", fontFamily: "Inter, sans-serif" }}
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#b8a48a" }} />
            </div>
          </div>
        </div>

        {/* Active filter chips */}
        {(activeFiltersCount > 0 || search) && (
          <div className="flex items-center gap-2 mb-5 flex-wrap">
            <span className="text-xs" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>Active filters:</span>
            {activeCategory !== "all" && (
              <button
                onClick={() => { setActiveCategory("all"); setSearchParams({}); }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                style={{ background: "#fff5f0", color: "#e87a55", border: "1px solid #f5b8a0", fontFamily: "Inter, sans-serif" }}
              >
                {categories.find((c) => c.id === activeCategory)?.label}
                <X size={11} />
              </button>
            )}
            {selectedColors.map((c) => (
              <button
                key={c}
                onClick={() => toggleColor(c)}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                style={{ background: "#fff5f0", color: "#e87a55", border: "1px solid #f5b8a0", fontFamily: "Inter, sans-serif" }}
              >
                {c} <X size={11} />
              </button>
            ))}
            <button
              onClick={clearFilters}
              className="text-xs underline"
              style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}
            >
              Clear all
            </button>
          </div>
        )}

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🌸</p>
            <h3 className="text-xl font-semibold mb-2" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>No blooms found</h3>
            <p className="text-sm mb-6" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>Try adjusting your filters</p>
            <button
              onClick={clearFilters}
              className="btn-primary px-6 py-2.5 rounded-full text-sm font-medium"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div
            className="grid gap-4 sm:gap-6"
            style={{ gridTemplateColumns: `repeat(${gridCols === 2 ? 2 : "auto-fill"}, minmax(${gridCols === 4 ? "220px" : gridCols === 3 ? "260px" : "300px"}, 1fr))` }}
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Filters Drawer */}
      {filtersOpen && (
        <>
          <div className="fixed inset-0 overlay z-40" onClick={() => setFiltersOpen(false)} />
          <div
            className="fixed left-0 top-0 h-full w-72 sm:w-80 z-50 flex flex-col overflow-y-auto animate-slide-in-right"
            style={{ background: "white", boxShadow: "4px 0 24px rgba(0,0,0,0.1)" }}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor: "#e5d8c4" }}>
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={18} style={{ color: "#e87a55" }} />
                <h3 className="font-semibold" style={{ color: "#3d3530", fontFamily: "'Playfair Display', serif" }}>Filters</h3>
              </div>
              <button onClick={() => setFiltersOpen(false)}>
                <X size={18} style={{ color: "#3d3530" }} />
              </button>
            </div>

            <div className="flex-1 px-6 py-6 space-y-8">
              {/* Category */}
              <div>
                <h4 className="text-sm font-semibold mb-3" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Category</h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setActiveCategory(cat.id);
                        if (cat.id !== "all") setSearchParams({ category: cat.id });
                        else setSearchParams({});
                      }}
                      className="flex items-center justify-between w-full px-3 py-2 rounded-xl text-sm transition-all"
                      style={{
                        background: activeCategory === cat.id ? "#fff5f0" : "transparent",
                        color: activeCategory === cat.id ? "#e87a55" : "#3d3530",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      <span>{cat.label}</span>
                      <span className="text-xs" style={{ color: "#b8a48a" }}>
                        {cat.id === "all" ? products.length : products.filter((p) => p.category === cat.id).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="text-sm font-semibold mb-3" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Price Range</h4>
                <div className="flex justify-between text-xs mb-3" style={{ color: "#b8a48a", fontFamily: "Inter, sans-serif" }}>
                  <span>₹{priceRange[0].toLocaleString()}</span>
                  <span>₹{priceRange[1].toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="100"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full"
                />
                <div className="flex gap-2 mt-3">
                  <input
                    type="number"
                    placeholder="Min"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                    className="input-field w-full px-3 py-1.5 rounded-lg text-xs"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="input-field w-full px-3 py-1.5 rounded-lg text-xs"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  />
                </div>
              </div>

              {/* Colors */}
              <div>
                <h4 className="text-sm font-semibold mb-3" style={{ color: "#3d3530", fontFamily: "Inter, sans-serif" }}>Color</h4>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => toggleColor(color.id)}
                      title={color.label}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                      style={{
                        background: selectedColors.includes(color.id) ? "#fff5f0" : "white",
                        color: selectedColors.includes(color.id) ? "#e87a55" : "#3d3530",
                        border: selectedColors.includes(color.id) ? "1.5px solid #f5b8a0" : "1.5px solid #e5d8c4",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white"
                        style={{ background: color.hex, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
                      />
                      {color.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t space-y-2" style={{ borderColor: "#e5d8c4" }}>
              <button
                onClick={() => setFiltersOpen(false)}
                className="btn-primary w-full py-3 rounded-xl text-sm font-semibold"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Show {filtered.length} Results
              </button>
              <button
                onClick={clearFilters}
                className="btn-outline w-full py-2.5 rounded-xl text-sm font-medium"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Clear All Filters
              </button>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
