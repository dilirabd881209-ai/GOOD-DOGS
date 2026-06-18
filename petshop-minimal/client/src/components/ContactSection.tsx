/**
 * PawNature ContactSection — Muji Breath Design (Enhanced)
 * Paper texture, calm brand voice, floating form card
 * Caring CTA copy, natural badge labels
 */
import { useEffect, useRef, useState } from "react";

export default function ContactSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "#F7F5F0",
    border: "1px solid #E0DDD8",
    borderRadius: "3px",
    padding: "0.8125rem 1rem",
    fontFamily: "'Noto Sans TC', sans-serif",
    fontWeight: 300,
    fontSize: "0.9375rem",
    color: "#2C2A27",
    outline: "none",
    transition: "border-color 200ms",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "'Noto Sans TC', sans-serif",
    fontWeight: 300,
    fontSize: "0.6875rem",
    letterSpacing: "0.1em",
    color: "#7A7570",
    marginBottom: "0.5rem",
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="paper-texture"
      style={{ background: "#F7F5F0", padding: "7rem 0" }}
    >
      <div className="container">
        <div className="grid md:grid-cols-[1fr_1.1fr] gap-16 items-start">
          {/* Left: Info */}
          <div>
            <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <span className="natural-badge">Contact Us</span>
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
                聯絡我們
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
                  lineHeight: 2,
                  color: "#7A7570",
                }}
              >
                有任何關於毛孩的問題，或想了解更多天然寵物用品，歡迎隨時與我們分享。我們的專業團隊將在一個工作天內溫暖回應。
              </p>
            </div>

            {/* Contact Info Cards */}
            <div
              className={`mt-8 space-y-3 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "320ms" }}
            >
              {[
                {
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 4l6 5 6-5M2 4h12v9H2V4z" stroke="#8B7355" strokeWidth="1.2" strokeLinejoin="round" />
                    </svg>
                  ),
                  label: "電子郵件",
                  value: "hello@pawnature.com",
                },
                {
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="6" stroke="#8B7355" strokeWidth="1.2" />
                      <path d="M8 5v3.5l2 1.5" stroke="#8B7355" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  ),
                  label: "服務時間",
                  value: "週一至週五 09:00 – 18:00",
                },
                {
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 2C5.8 2 4 3.8 4 6c0 3 4 8 4 8s4-5 4-8c0-2.2-1.8-4-4-4z" stroke="#8B7355" strokeWidth="1.2" />
                      <circle cx="8" cy="6" r="1.5" stroke="#8B7355" strokeWidth="1.2" />
                    </svg>
                  ),
                  label: "地址",
                  value: "台北市大安區仁愛路四段 100 號",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="float-card flex items-center gap-4"
                  style={{ padding: "1rem 1.25rem" }}
                >
                  <div style={{ flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Noto Sans TC', sans-serif",
                        fontWeight: 300,
                        fontSize: "0.6875rem",
                        letterSpacing: "0.1em",
                        color: "#8B7355",
                        marginBottom: "2px",
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Noto Sans TC', sans-serif",
                        fontWeight: 300,
                        fontSize: "0.875rem",
                        color: "#2C2A27",
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div
            className={`float-card transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ padding: "2.5rem", transitionDelay: "200ms" }}
          >
            {submitted ? (
              <div className="text-center py-10">
                <div style={{ marginBottom: "1rem" }}>
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663772061784/eBSCsJfgMGGjhzCYAEyreW/logo-pawnature-MCeEYSK4oZKN8DBCoSjN5A.png"
                    alt=""
                    style={{ width: "40px", height: "40px", objectFit: "contain", margin: "0 auto" }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: "1.75rem",
                    color: "#8B7355",
                    marginBottom: "1rem",
                  }}
                >
                  謝謝您的來信
                </div>
                <p
                  style={{
                    fontFamily: "'Noto Sans TC', sans-serif",
                    fontWeight: 300,
                    fontSize: "0.9375rem",
                    color: "#7A7570",
                    lineHeight: 1.9,
                  }}
                >
                  我們已收到您的訊息，
                  <br />
                  將於一個工作天內溫暖回覆。
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div
                  style={{
                    fontFamily: "'Noto Serif TC', serif",
                    fontWeight: 400,
                    fontSize: "1.25rem",
                    color: "#2C2A27",
                    marginBottom: "2rem",
                  }}
                >
                  傳遞您的想法
                </div>

                <div className="space-y-4">
                  <div>
                    <label style={labelStyle}>您的姓名</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "#8B7355")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "#E0DDD8")}
                      placeholder="王小明"
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>電子郵件</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "#8B7355")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "#E0DDD8")}
                      placeholder="example@email.com"
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>想對我們說的話</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      style={{ ...inputStyle, resize: "vertical" }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "#8B7355")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "#E0DDD8")}
                      placeholder="請輸入您想詢問的內容，或分享您的毛孩故事..."
                    />
                  </div>

                  <button
                    type="submit"
                    style={{
                      width: "100%",
                      background: "#8B7355",
                      color: "#fff",
                      fontFamily: "'Noto Sans TC', sans-serif",
                      fontWeight: 400,
                      fontSize: "0.875rem",
                      letterSpacing: "0.1em",
                      padding: "0.9375rem",
                      borderRadius: "3px",
                      border: "none",
                      transition: "background 200ms, transform 160ms",
                      marginTop: "0.5rem",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#7A6347")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "#8B7355")}
                    onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                    onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  >
                    傳遞給我們
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
