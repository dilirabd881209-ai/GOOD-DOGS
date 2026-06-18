/**
 * PawNature HeroSection — Muji Breath Design (Enhanced)
 * Material: cotton paper texture, warm beige ground
 * Asymmetric layout: text left, image right with organic border-radius
 * Stronger brand presence with paw mark + refined typography
 */
import { useEffect, useRef, useState } from "react";

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="paper-texture relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#F7F5F0" }}
    >
      {/* Warm radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 65% 50%, rgba(139,115,85,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10 grid md:grid-cols-[1fr_1.1fr] gap-10 items-center py-36 md:py-0 min-h-screen">
        {/* ── Left: Text ── */}
        <div className="flex flex-col justify-center">

          {/* Natural badge */}
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "0ms" }}
          >
            <span className="natural-badge">Natural Pet Living</span>
          </div>

          {/* Main headline */}
          <div
            className={`mt-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "80ms" }}
          >
            <h1
              style={{
                fontFamily: "'Noto Serif TC', serif",
                fontWeight: 400,
                fontSize: "clamp(2.5rem, 5.5vw, 4rem)",
                lineHeight: 1.25,
                color: "#2C2A27",
                letterSpacing: "0.01em",
              }}
            >
              給牠最自然
              <br />
              <span style={{ color: "#8B7355" }}>的日常</span>
            </h1>
          </div>

          {/* Divider */}
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "160ms", marginTop: "1.5rem" }}
          >
            <div className="section-divider" />
          </div>

          {/* Description */}
          <div
            className={`mt-5 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "240ms" }}
          >
            <p
              style={{
                fontFamily: "'Noto Sans TC', sans-serif",
                fontWeight: 300,
                fontSize: "1rem",
                lineHeight: 2,
                color: "#7A7570",
                maxWidth: "360px",
              }}
            >
              PawNature 精選天然素材，
              <br />
              為每一位用心的飼主，
              <br />
              打造簡單而純粹的寵物生活。
            </p>
          </div>

          {/* CTA */}
          <div
            className={`mt-10 flex flex-wrap items-center gap-5 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "320ms" }}
          >
            <button
              onClick={() => scrollTo("#products")}
              style={{
                background: "#8B7355",
                color: "#fff",
                fontFamily: "'Noto Sans TC', sans-serif",
                fontWeight: 400,
                fontSize: "0.875rem",
                letterSpacing: "0.1em",
                padding: "0.8125rem 2.25rem",
                borderRadius: "3px",
                border: "none",
                transition: "background 200ms, transform 160ms",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#7A6347")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#8B7355")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              陪牠開始自然日常
            </button>
            <button onClick={() => scrollTo("#philosophy")} className="paw-btn">
              了解品牌理念 →
            </button>
          </div>

          {/* Small brand proof */}
          <div
            className={`mt-12 flex items-center gap-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "400ms" }}
          >
            {[
              { num: "500+", label: "精選商品" },
              { num: "50K+", label: "信任飼主" },
              { num: "100%", label: "天然認證" },
            ].map((item, i) => (
              <div key={item.label} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 500,
                    fontSize: "1.375rem",
                    color: "#8B7355",
                    lineHeight: 1,
                  }}
                >
                  {item.num}
                </span>
                <span
                  style={{
                    fontFamily: "'Noto Sans TC', sans-serif",
                    fontWeight: 300,
                    fontSize: "0.6875rem",
                    color: "#7A7570",
                    letterSpacing: "0.08em",
                  }}
                >
                  {item.label}
                </span>
                {i < 2 && (
                  <div
                    style={{
                      position: "absolute",
                      display: "none",
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Image ── */}
        <div
          className={`relative transition-all duration-1000 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          style={{ transitionDelay: "180ms" }}
        >
          {/* Main image with organic border-radius */}
          <div
            className="relative overflow-hidden"
            style={{
              borderRadius: "6px 100px 6px 100px",
              boxShadow: "0 8px 48px rgba(44,42,39,0.12)",
            }}
          >
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663772061784/eBSCsJfgMGGjhzCYAEyreW/hero-main-CfiVCKGSNegMifgkCa8J7o.webp"
              alt="PawNature 寵物生活"
              className="w-full object-cover"
              style={{ aspectRatio: "4/3.2", maxHeight: "540px" }}
            />
          </div>

          {/* Floating brand badge */}
          <div
            className="float-card absolute hidden md:flex flex-col items-center justify-center"
            style={{
              bottom: "-1.5rem",
              left: "-2rem",
              padding: "1.25rem 1.75rem",
              gap: "4px",
            }}
          >
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663772061784/eBSCsJfgMGGjhzCYAEyreW/logo-pawnature-MCeEYSK4oZKN8DBCoSjN5A.png"
              alt=""
              style={{ width: "28px", height: "28px", objectFit: "contain", marginBottom: "4px" }}
            />
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 500,
                fontSize: "1.5rem",
                color: "#8B7355",
                lineHeight: 1,
              }}
            >
              100%
            </div>
            <div
              style={{
                fontFamily: "'Noto Sans TC', sans-serif",
                fontWeight: 300,
                fontSize: "0.6875rem",
                color: "#7A7570",
                letterSpacing: "0.1em",
              }}
            >
              天然素材認證
            </div>
          </div>

          {/* Decorative line element */}
          <div
            className="absolute top-6 -right-4 hidden lg:block"
            style={{
              width: "1px",
              height: "80px",
              background: "linear-gradient(to bottom, transparent, #8B7355, transparent)",
              opacity: 0.4,
            }}
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: 0.5, transition: "opacity 200ms" }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
        aria-label="向下捲動"
      >
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "0.75rem",
            letterSpacing: "0.15em",
            color: "#7A7570",
          }}
        >
          scroll
        </span>
        <svg width="1" height="32" viewBox="0 0 1 32" style={{ overflow: "visible" }}>
          <line x1="0.5" y1="0" x2="0.5" y2="32" stroke="#8B7355" strokeWidth="1" />
          <circle cx="0.5" cy="32" r="2.5" fill="#8B7355" />
        </svg>
      </button>
    </section>
  );
}
