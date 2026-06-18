/**
 * PawNature PhilosophySection — Muji Breath Design (Enhanced)
 * Linen texture, editorial quote, floating feature cards
 * Stronger brand personality, calm caring voice
 */
import { useEffect, useRef, useState } from "react";

const FEATURES = [
  {
    iconPath: "M9 14l3.5 3.5L19 10",
    iconCircle: true,
    title: "天然素材認證",
    description: "所有商品均通過嚴格的天然素材認證，確保對毛孩安全無虞。",
  },
  {
    iconPath: "M14 4C9 4 5 8 5 13c0 3 1.5 5.5 4 7l5 4 5-4c2.5-1.5 4-4 4-7 0-5-4-9-9-9z",
    iconCircle: false,
    title: "用心設計",
    description: "每件商品由專業設計師與獸醫師共同研發，兼顧美感與實用。",
  },
  {
    iconPath: "M14 5v18M5 14h18",
    iconCircle: true,
    title: "環境友善",
    description: "採用可回收包裝與永續生產方式，為地球與毛孩的未來共同努力。",
  },
  {
    iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    iconCircle: false,
    title: "專業服務",
    description: "提供專業的寵物飲食與生活諮詢，讓每位飼主都能獲得最好的建議。",
  },
];

function FeatureIcon({ path, circle }: { path: string; circle: boolean }) {
  return (
    <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
      {circle && <circle cx="14" cy="14" r="11" stroke="#8B7355" strokeWidth="1.2" />}
      <path d={path} stroke="#8B7355" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PhilosophySection() {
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
      id="philosophy"
      ref={ref}
      className="linen-texture"
      style={{ background: "#EFECE6", padding: "7rem 0" }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="mb-14 max-w-lg">
          <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="natural-badge">Our Philosophy</span>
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
              我們的品牌理念
            </h2>
          </div>
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "160ms", marginTop: "1.25rem" }}
          >
            <div className="section-divider" />
          </div>
          <div
            className={`mt-5 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "240ms" }}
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
              我們相信，真正的愛是回歸本質——選擇對的，而非多的。
            </p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feature, i) => (
            <div
              key={feature.title}
              className={`float-card transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{
                padding: "2rem 1.75rem",
                transitionDelay: `${i * 80 + 240}ms`,
              }}
            >
              <div style={{ marginBottom: "1.25rem" }}>
                <FeatureIcon path={feature.iconPath} circle={feature.iconCircle} />
              </div>
              <h3
                style={{
                  fontFamily: "'Noto Serif TC', serif",
                  fontWeight: 400,
                  fontSize: "1rem",
                  color: "#2C2A27",
                  marginBottom: "0.75rem",
                  lineHeight: 1.5,
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Noto Sans TC', sans-serif",
                  fontWeight: 300,
                  fontSize: "0.875rem",
                  lineHeight: 1.85,
                  color: "#7A7570",
                }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Editorial quote block */}
        <div
          className={`mt-20 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "560ms" }}
        >
          <div
            style={{
              borderLeft: "2px solid #8B7355",
              paddingLeft: "2rem",
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            <blockquote
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
                fontWeight: 300,
                fontSize: "clamp(1.25rem, 2.5vw, 1.625rem)",
                color: "#2C2A27",
                lineHeight: 1.65,
              }}
            >
              "The simplest things are often the truest."
            </blockquote>
            <div
              style={{
                marginTop: "0.875rem",
                fontFamily: "'Noto Sans TC', sans-serif",
                fontWeight: 300,
                fontSize: "0.75rem",
                letterSpacing: "0.12em",
                color: "#8B7355",
              }}
            >
              — PawNature 品牌精神
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
