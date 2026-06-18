/**
 * PawNature ProductsSection — Muji Breath Design (Enhanced)
 * Floating product cards with natural label tags
 * Image hover zoom, warm brown accent, calm CTA copy
 */
import { useEffect, useRef, useState } from "react";

const PRODUCTS = [
  {
    id: 1,
    category: "天然飲食",
    categoryEN: "Natural Food",
    title: "有機天然糧食",
    description: "精選有機食材，無人工添加物，讓毛孩每一口都吃得安心健康。",
    tag: "飼主首選",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663772061784/eBSCsJfgMGGjhzCYAEyreW/product-food-RfsHhYDsce5LVuPKt4Lo2X.webp",
  },
  {
    id: 2,
    category: "天然玩具",
    categoryEN: "Natural Toys",
    title: "手工棉繩玩具",
    description: "以天然棉繩與木材製成，安全無毒，陪伴毛孩快樂玩耍每一天。",
    tag: "新品上市",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663772061784/eBSCsJfgMGGjhzCYAEyreW/product-toys-PEBjwsPkaYtqe7DVZyvN93.webp",
  },
  {
    id: 3,
    category: "精品配件",
    categoryEN: "Accessories",
    title: "真皮棉麻牽繩組",
    description: "植鞣真皮搭配棉麻織帶，耐用且舒適，讓每次散步都成為美好時光。",
    tag: "精選系列",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663772061784/eBSCsJfgMGGjhzCYAEyreW/product-accessories-3tpUT2amejhVNFDHdHJDQx.webp",
  },
];

function ProductCard({ product, delay }: { product: typeof PRODUCTS[0]; delay: number }) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`float-card overflow-hidden transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      style={{ transitionDelay: `${delay}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "1/1" }}>
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover"
          style={{
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 600ms cubic-bezier(0.23,1,0.32,1)",
          }}
        />
        {/* Natural tag */}
        <div
          className="absolute top-3 left-3"
          style={{
            background: "rgba(44,42,39,0.72)",
            backdropFilter: "blur(4px)",
            color: "#F7F5F0",
            fontFamily: "'Noto Sans TC', sans-serif",
            fontWeight: 300,
            fontSize: "0.6875rem",
            letterSpacing: "0.1em",
            padding: "0.2rem 0.625rem",
            borderRadius: "2px",
          }}
        >
          {product.tag}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "1.625rem 1.5rem 1.5rem" }}>
        {/* Category */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.625rem" }}>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "0.75rem",
              color: "#B0A898",
              letterSpacing: "0.08em",
            }}
          >
            {product.categoryEN}
          </span>
          <span style={{ width: "16px", height: "1px", background: "#E0DDD8", display: "inline-block" }} />
          <span
            style={{
              fontFamily: "'Noto Sans TC', sans-serif",
              fontWeight: 300,
              fontSize: "0.6875rem",
              letterSpacing: "0.1em",
              color: "#8B7355",
            }}
          >
            {product.category}
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "'Noto Serif TC', serif",
            fontWeight: 400,
            fontSize: "1.125rem",
            color: "#2C2A27",
            lineHeight: 1.4,
            marginBottom: "0.75rem",
          }}
        >
          {product.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontFamily: "'Noto Sans TC', sans-serif",
            fontWeight: 300,
            fontSize: "0.875rem",
            lineHeight: 1.85,
            color: "#7A7570",
            marginBottom: "1.25rem",
          }}
        >
          {product.description}
        </p>

        {/* CTA */}
        <div style={{ borderTop: "1px solid #E0DDD8", paddingTop: "1rem" }}>
          <button className="paw-btn">陪牠帶回家 →</button>
        </div>
      </div>
    </div>
  );
}

export default function ProductsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="products"
      ref={ref}
      className="paper-texture"
      style={{ background: "#F7F5F0", padding: "7rem 0" }}
    >
      <div className="container">
        {/* Section Header — editorial layout */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div
              className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <span className="natural-badge">Our Products</span>
            </div>
            <div
              className={`mt-5 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "80ms" }}
            >
              <h2
                style={{
                  fontFamily: "'Noto Serif TC', serif",
                  fontWeight: 400,
                  fontSize: "clamp(1.875rem, 3.5vw, 2.75rem)",
                  color: "#2C2A27",
                }}
              >
                精選產品系列
              </h2>
            </div>
            <div
              className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "160ms", marginTop: "1.25rem" }}
            >
              <div className="section-divider" />
            </div>
          </div>
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "240ms", maxWidth: "320px" }}
          >
            <p
              style={{
                fontFamily: "'Noto Sans TC', sans-serif",
                fontWeight: 300,
                fontSize: "0.9375rem",
                color: "#7A7570",
                lineHeight: 1.9,
              }}
            >
              每一件商品都是對毛孩的承諾——天然、安全、用心製作。
            </p>
          </div>
        </div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} delay={i * 100} />
          ))}
        </div>

        {/* View All */}
        <div
          className={`mt-14 flex justify-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "450ms" }}
        >
          <button
            style={{
              border: "1px solid #8B7355",
              color: "#8B7355",
              background: "transparent",
              fontFamily: "'Noto Sans TC', sans-serif",
              fontWeight: 400,
              fontSize: "0.875rem",
              letterSpacing: "0.1em",
              padding: "0.8125rem 3rem",
              borderRadius: "3px",
              transition: "background 200ms, color 200ms, transform 160ms",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#8B7355";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#8B7355";
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            探索所有商品
          </button>
        </div>
      </div>
    </section>
  );
}
