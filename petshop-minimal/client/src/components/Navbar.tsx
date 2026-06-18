/**
 * PawNature Navbar — Muji Breath Design
 * Transparent on top, transitions to warm white on scroll
 * Logo: paw icon + PawNature wordmark in warm brown
 */
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "關於我們", href: "#about" },
  { label: "產品系列", href: "#products" },
  { label: "品牌理念", href: "#philosophy" },
  { label: "聯絡我們", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(247, 245, 240, 0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #E0DDD8" : "1px solid transparent",
      }}
    >
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        >
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663772061784/eBSCsJfgMGGjhzCYAEyreW/logo-pawnature-MCeEYSK4oZKN8DBCoSjN5A.png"
            alt="PawNature Logo"
            className="w-8 h-8 object-contain"
          />
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 500,
              fontSize: "1.25rem",
              letterSpacing: "0.06em",
              color: "#8B7355",
            }}
          >
            PawNature
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="paw-btn"
              style={{ color: scrolled ? "#2C2A27" : "#2C2A27" }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            style={{
              background: "#8B7355",
              color: "#fff",
              fontFamily: "'Noto Sans TC', sans-serif",
              fontWeight: 400,
              fontSize: "0.8125rem",
              letterSpacing: "0.08em",
              padding: "0.5rem 1.25rem",
              borderRadius: "4px",
              border: "none",
              transition: "background 200ms",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#7A6347")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#8B7355")}
          >
            立即諮詢
          </button>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="開啟選單"
        >
          <span
            className="block w-5 h-px transition-all duration-200"
            style={{
              background: "#2C2A27",
              transform: menuOpen ? "rotate(45deg) translate(3px, 3px)" : "none",
            }}
          />
          <span
            className="block w-5 h-px transition-all duration-200"
            style={{
              background: "#2C2A27",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-5 h-px transition-all duration-200"
            style={{
              background: "#2C2A27",
              transform: menuOpen ? "rotate(-45deg) translate(3px, -3px)" : "none",
            }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            background: "rgba(247, 245, 240, 0.98)",
            borderTop: "1px solid #E0DDD8",
            padding: "1.5rem",
          }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="block w-full text-left py-3"
              style={{
                fontFamily: "'Noto Sans TC', sans-serif",
                fontWeight: 300,
                fontSize: "0.9375rem",
                color: "#2C2A27",
                borderBottom: "1px solid #E0DDD8",
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            className="mt-4 w-full py-3 text-center"
            style={{
              background: "#8B7355",
              color: "#fff",
              fontFamily: "'Noto Sans TC', sans-serif",
              fontWeight: 400,
              fontSize: "0.875rem",
              letterSpacing: "0.08em",
              borderRadius: "4px",
              border: "none",
            }}
          >
            立即諮詢
          </button>
        </div>
      )}
    </header>
  );
}
