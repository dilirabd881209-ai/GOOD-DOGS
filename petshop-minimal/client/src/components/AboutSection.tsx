/**
 * PawNature AboutSection — Muji Breath Design (Enhanced)
 * Linen texture background, editorial brand storytelling
 * Asymmetric: text left (wider), stats right as floating cards
 */
import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: "500+", label: "精選商品", sub: "Products" },
  { value: "8年", label: "品牌深耕", sub: "Years" },
  { value: "50,000+", label: "信任飼主", sub: "Owners" },
  { value: "100%", label: "天然認證", sub: "Natural" },
];

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="linen-texture"
      style={{ background: "#EFECE6", padding: "7rem 0" }}
    >
      <div className="container">
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-16 items-center">
          {/* Left: Brand storytelling */}
          <div>
            <div
              className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <span className="natural-badge">About PawNature</span>
            </div>

            <div
              className={`mt-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "80ms" }}
            >
              <h2
                style={{
                  fontFamily: "'Noto Serif TC', serif",
                  fontWeight: 400,
                  fontSize: "clamp(1.875rem, 3.5vw, 2.75rem)",
                  color: "#2C2A27",
                  lineHeight: 1.35,
                }}
              >
                簡單，
                <br />
                是最深的愛
              </h2>
            </div>

            <div
              className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "160ms", marginTop: "1.5rem" }}
            >
              <div className="section-divider" />
            </div>

            <div
              className={`mt-5 space-y-4 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "240ms" }}
            >
              <p
                style={{
                  fontFamily: "'Noto Sans TC', sans-serif",
                  fontWeight: 300,
                  fontSize: "0.9375rem",
                  lineHeight: 2,
                  color: "#7A7570",
                }}
              >
                PawNature 創立於對寵物的深厚情感。我們相信，最好的寵物用品應該像大自然本身一樣——純粹、無多餘添加、對生命友善。
              </p>
              <p
                style={{
                  fontFamily: "'Noto Sans TC', sans-serif",
                  fontWeight: 300,
                  fontSize: "0.9375rem",
                  lineHeight: 2,
                  color: "#7A7570",
                }}
              >
                每一件商品都經過嚴格篩選，從原料來源到製作工藝，我們只選擇對毛孩真正好的。
              </p>
            </div>

            {/* Brand values as inline tags */}
            <div
              className={`mt-8 flex flex-wrap gap-2 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "320ms" }}
            >
              {["天然素材", "無添加物", "環境友善", "獸醫認可"].map((tag) => (
                <span key={tag} className="natural-badge">{tag}</span>
              ))}
            </div>

            <div
              className={`mt-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "400ms" }}
            >
              <button className="paw-btn">了解更多品牌故事 →</button>
            </div>
          </div>

          {/* Right: Stats as floating cards (2×2 grid) */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`float-card transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{
                  padding: "1.75rem 1.5rem",
                  transitionDelay: `${i * 80 + 200}ms`,
                }}
              >
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 500,
                    fontSize: "2.5rem",
                    color: "#8B7355",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "'Noto Sans TC', sans-serif",
                    fontWeight: 400,
                    fontSize: "0.8125rem",
                    color: "#2C2A27",
                    marginTop: "0.5rem",
                    letterSpacing: "0.04em",
                  }}
                >
                  {stat.label}
                </div>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: "0.75rem",
                    color: "#B0A898",
                    marginTop: "2px",
                    letterSpacing: "0.06em",
                  }}
                >
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
