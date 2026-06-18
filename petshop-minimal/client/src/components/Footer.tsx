/**
 * PawNature Footer — Muji Breath Design (Enhanced)
 * Deep warm dark background, brand paw mark, calm voice
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "#2C2A27", padding: "5rem 0 2.5rem" }}>
      <div className="container">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-12 mb-14">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663772061784/eBSCsJfgMGGjhzCYAEyreW/logo-pawnature-MCeEYSK4oZKN8DBCoSjN5A.png"
                alt="PawNature"
                className="w-8 h-8 object-contain"
                style={{ opacity: 0.85 }}
              />
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 500,
                  fontSize: "1.25rem",
                  letterSpacing: "0.06em",
                  color: "#F7F5F0",
                }}
              >
                PawNature
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Noto Sans TC', sans-serif",
                fontWeight: 300,
                fontSize: "0.875rem",
                lineHeight: 1.95,
                color: "rgba(247,245,240,0.45)",
                maxWidth: "260px",
              }}
            >
              給牠最自然的日常。
              <br />
              為每一位用心的飼主，
              <br />
              精選天然寵物用品。
            </p>

            {/* Brand tagline */}
            <div
              style={{
                marginTop: "1.5rem",
                borderLeft: "2px solid rgba(139,115,85,0.4)",
                paddingLeft: "1rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "0.875rem",
                  color: "rgba(139,115,85,0.7)",
                  letterSpacing: "0.04em",
                }}
              >
                Simple is the deepest love.
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div
              style={{
                fontFamily: "'Noto Sans TC', sans-serif",
                fontWeight: 400,
                fontSize: "0.6875rem",
                letterSpacing: "0.15em",
                color: "rgba(247,245,240,0.5)",
                marginBottom: "1.25rem",
                textTransform: "uppercase",
              }}
            >
              快速連結
            </div>
            {[
              { label: "關於我們", id: "#about" },
              { label: "產品系列", id: "#products" },
              { label: "品牌理念", id: "#philosophy" },
              { label: "聯絡我們", id: "#contact" },
            ].map((link) => (
              <div key={link.label} style={{ marginBottom: "0.75rem" }}>
                <button
                  onClick={() => scrollTo(link.id)}
                  style={{
                    fontFamily: "'Noto Sans TC', sans-serif",
                    fontWeight: 300,
                    fontSize: "0.875rem",
                    color: "rgba(247,245,240,0.45)",
                    background: "none",
                    border: "none",
                    padding: 0,
                    transition: "color 200ms",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#F7F5F0")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(247,245,240,0.45)")}
                >
                  {link.label}
                </button>
              </div>
            ))}
          </div>

          {/* Social */}
          <div>
            <div
              style={{
                fontFamily: "'Noto Sans TC', sans-serif",
                fontWeight: 400,
                fontSize: "0.6875rem",
                letterSpacing: "0.15em",
                color: "rgba(247,245,240,0.5)",
                marginBottom: "1.25rem",
                textTransform: "uppercase",
              }}
            >
              追蹤我們
            </div>
            {["Instagram", "Facebook", "LINE 官方帳號"].map((social) => (
              <div key={social} style={{ marginBottom: "0.75rem" }}>
                <button
                  style={{
                    fontFamily: "'Noto Sans TC', sans-serif",
                    fontWeight: 300,
                    fontSize: "0.875rem",
                    color: "rgba(247,245,240,0.45)",
                    background: "none",
                    border: "none",
                    padding: 0,
                    transition: "color 200ms",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#F7F5F0")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(247,245,240,0.45)")}
                >
                  {social}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            paddingTop: "1.75rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: "'Noto Sans TC', sans-serif",
              fontWeight: 300,
              fontSize: "0.75rem",
              color: "rgba(247,245,240,0.3)",
              letterSpacing: "0.06em",
            }}
          >
            © {currentYear} PawNature. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
