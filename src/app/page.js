'use client';

import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────
   COLOR TOKENS  (exact reference match)
   Primary teal : #1a7a7d
   Dark navy    : #1e2d3d
   Light bg     : #f5f5f0
   Card bg      : #ffffff
   Accent blue  : #2d6a8f
───────────────────────────────────────── */

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, style = {}, className = "" }) {
  const [ref, v] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: v ? 1 : 0,
        transform: v ? "translateY(0px)" : "translateY(28px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["Home", "Features", "About", "Testimonials", "Contact"];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; font-family: 'Inter', sans-serif; }
        body { background: #fff; color: #1e2d3d; }
        ::selection { background: #1a7a7d33; }

        .nav-link {
          font-size: 14px;
          font-weight: 500;
          color: #4a5568;
          text-decoration: none;
          transition: color 0.2s;
        }
        .nav-link:hover { color: #1e2d3d; }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #1a7a7d;
          color: #fff;
          font-weight: 600;
          font-size: 14px;
          padding: 10px 22px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          text-decoration: none;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
        }
        .btn-primary:hover { background: #155f62; box-shadow: 0 4px 14px rgba(26,122,125,0.35); transform: translateY(-1px); }

        .btn-outline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          color: #1e2d3d;
          font-weight: 600;
          font-size: 14px;
          padding: 10px 22px;
          border-radius: 8px;
          border: 1.5px solid #d0d8e0;
          cursor: pointer;
          text-decoration: none;
          transition: border-color 0.2s, box-shadow 0.2s, transform 0.15s;
        }
        .btn-outline:hover { border-color: #1a7a7d; box-shadow: 0 4px 12px rgba(0,0,0,0.08); transform: translateY(-1px); }

        .section-tag {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #1a7a7d;
          background: rgba(26,122,125,0.08);
          padding: 4px 12px;
          border-radius: 100px;
          margin-bottom: 12px;
        }

        .feature-card {
          background: #fff;
          border-radius: 16px;
          border: 1px solid #e8edf2;
          padding: 28px 24px;
          transition: transform 0.25s, box-shadow 0.25s;
          cursor: default;
        }
        .feature-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.09); }

        .testimonial-card {
          background: #fff;
          border: 1.5px solid #d6e8ea;
          border-radius: 16px;
          padding: 28px;
          position: relative;
          transition: box-shadow 0.2s;
        }
        .testimonial-card::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 28px;
          width: 18px;
          height: 10px;
          background: #fff;
          clip-path: polygon(0 0, 100% 0, 50% 100%);
          border-left: 1.5px solid #d6e8ea;
          border-right: 1.5px solid #d6e8ea;
        }
        .testimonial-card:hover { box-shadow: 0 8px 24px rgba(26,122,125,0.1); }

        input, textarea {
          width: 100%;
          padding: 12px 16px;
          border: 1.5px solid #d8e0e8;
          border-radius: 8px;
          font-size: 14px;
          font-family: 'Inter', sans-serif;
          color: #1e2d3d;
          background: #fff;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        input::placeholder, textarea::placeholder { color: #aab4be; }
        input:focus, textarea:focus {
          border-color: #1a7a7d;
          box-shadow: 0 0 0 3px rgba(26,122,125,0.12);
        }
        textarea { resize: none; }

        .footer-link {
          display: block;
          font-size: 13px;
          color: #8fa3b8;
          text-decoration: none;
          margin-bottom: 10px;
          transition: color 0.2s;
        }
        .footer-link:hover { color: #fff; }

        .social-icon {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 700;
          color: white;
          text-decoration: none;
          transition: transform 0.2s, opacity 0.2s;
        }
        .social-icon:hover { transform: scale(1.1); opacity: 0.9; }
      `}</style>

      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.97)" : "#fff",
        borderBottom: scrolled ? "1px solid #e8edf2" : "1px solid #e8edf2",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        transition: "all 0.3s",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          {/* Logo */}
          <a href="#" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "#1a7a7d", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="9 22 9 12 15 12 15 22" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span style={{ fontWeight: 700, fontSize: 17, color: "#1e2d3d", letterSpacing: "-0.01em" }}>BrandName</span>
          </a>

          {/* Desktop nav */}
          <div style={{ display: "flex", alignItems: "center", gap: 36 }} className="desktop-nav">
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
            ))}
          </div>

          {/* CTA */}
          <a href="#contact" className="btn-primary desktop-cta">Get Started</a>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 6 }}
            className="hamburger"
          >
            <div style={{ width: 22, height: 2, background: "#1e2d3d", marginBottom: 5, borderRadius: 2, transition: "all 0.2s", transform: open ? "rotate(45deg) translate(5px, 5px)" : "" }} />
            <div style={{ width: 22, height: 2, background: "#1e2d3d", marginBottom: 5, borderRadius: 2, transition: "all 0.2s", opacity: open ? 0 : 1 }} />
            <div style={{ width: 22, height: 2, background: "#1e2d3d", borderRadius: 2, transition: "all 0.2s", transform: open ? "rotate(-45deg) translate(5px, -5px)" : "" }} />
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div style={{ borderTop: "1px solid #e8edf2", background: "#fff", padding: "16px 32px 20px" }}>
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="nav-link" style={{ display: "block", padding: "10px 0", borderBottom: "1px solid #f0f4f7" }} onClick={() => setOpen(false)}>{l}</a>
            ))}
            <a href="#contact" className="btn-primary" style={{ marginTop: 16, width: "100%" }} onClick={() => setOpen(false)}>Get Started</a>
          </div>
        )}
      </nav>
    </>
  );
}

/* ══════════════════════════════════════════
   HERO
══════════════════════════════════════════ */
function Hero() {
  return (
    <section id="home" style={{ paddingTop: 64, background: "#fff", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
        {/* Left */}
        <div style={{ animation: "fadeSlideIn 0.7s ease both" }}>
          <style>{`@keyframes fadeSlideIn { from { opacity:0; transform:translateY(24px);} to {opacity:1;transform:translateY(0);} }`}</style>
          <h1 style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 800, color: "#1e2d3d", lineHeight: 1.1, letterSpacing: "-0.025em", marginBottom: 18 }}>
            Innovative Solutions<br />for Your Business
          </h1>
          <p style={{ fontSize: 16, color: "#6b7f93", lineHeight: 1.7, marginBottom: 36, maxWidth: 420 }}>
            Empowering your success with cutting-edge strategies and intelligent tools built for the modern enterprise.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="#contact" className="btn-primary" style={{ padding: "12px 28px", fontSize: 15 }}>Get Started</a>
            <a href="#features" className="btn-outline" style={{ padding: "12px 28px", fontSize: 15 }}>Learn More</a>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 40, marginTop: 52, paddingTop: 32, borderTop: "1px solid #edf0f3" }}>
            {[["500+", "Happy Clients"], ["98%", "Satisfaction Rate"], ["10+", "Years Experience"]].map(([v, l]) => (
              <div key={l}>
                <div style={{ fontSize: 26, fontWeight: 800, color: "#1a7a7d" }}>{v}</div>
                <div style={{ fontSize: 12, color: "#8a9eb2", marginTop: 3, fontWeight: 500 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — illustrated business scene */}
        <div style={{ position: "relative", display: "flex", justifyContent: "center", paddingBottom: 0, animation: "fadeSlideIn 0.7s ease 0.15s both" }}>
          {/* Big circle bg */}
          <div style={{
            width: 420, height: 420, borderRadius: "50%",
            background: "linear-gradient(135deg, #e8f4f5 0%, #d0eaeb 100%)",
            position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {/* Floating dashboard card */}
            <div style={{
              position: "absolute", top: 24, right: -24,
              background: "#fff", borderRadius: 14, padding: "14px 18px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)", width: 180,
            }}>
              <div style={{ fontSize: 10, color: "#8a9eb2", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.08em" }}>Revenue</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#1e2d3d" }}>$84.2K</div>
              <div style={{ display: "flex", gap: 3, marginTop: 8, alignItems: "flex-end", height: 32 }}>
                {[40, 60, 45, 80, 55, 90, 70].map((h, i) => (
                  <div key={i} style={{
                    flex: 1, borderRadius: 3,
                    height: `${h}%`,
                    background: i === 5 ? "#1a7a7d" : i === 3 ? "#2d9a9e" : "#c8e6e7",
                  }} />
                ))}
              </div>
            </div>

            {/* Center illustration — person at desk */}
            <div style={{ textAlign: "center" }}>
              {/* Desk + laptop */}
              <div style={{ position: "relative", display: "inline-block" }}>
                {/* Plant */}
                <div style={{ position: "absolute", right: -30, bottom: 0, fontSize: 48 }}>🌿</div>
                {/* Person */}
                <div style={{ fontSize: 90, lineHeight: 1 }}>💼</div>
                {/* Monitor */}
                <div style={{
                  background: "#1e2d3d", borderRadius: 10, padding: "10px 14px", marginTop: 8,
                  display: "flex", gap: 6, alignItems: "flex-end", height: 56,
                }}>
                  {[50, 70, 40, 85, 60, 95].map((h, i) => (
                    <div key={i} style={{ width: 10, borderRadius: 2, height: `${h}%`, background: i % 2 === 0 ? "#1a7a7d" : "#2d6a8f" }} />
                  ))}
                </div>
                {/* Paper plane */}
                <div style={{ position: "absolute", top: -20, left: -10, fontSize: 28, transform: "rotate(-30deg)" }}>✈️</div>
              </div>
            </div>

            {/* Pie chart card */}
            <div style={{
              position: "absolute", top: 30, left: -20,
              background: "#fff", borderRadius: 14, padding: "14px 16px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)", width: 140,
            }}>
              <div style={{ fontSize: 10, color: "#8a9eb2", fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em" }}>Market Share</div>
              <div style={{ display: "flex", gap: 4 }}>
                {[["#1a7a7d", "45%"], ["#2d9a9e", "30%"], ["#8cc8ca", "25%"]].map(([c, v]) => (
                  <div key={v} style={{ flex: 1 }}>
                    <div style={{ height: 6, borderRadius: 3, background: c, marginBottom: 3 }} />
                    <div style={{ fontSize: 9, color: "#8a9eb2", fontWeight: 600 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom growth card */}
            <div style={{
              position: "absolute", bottom: 20, left: -10,
              background: "#1a7a7d", borderRadius: 14, padding: "10px 14px",
              boxShadow: "0 8px 24px rgba(26,122,125,0.35)", color: "#fff",
            }}>
              <div style={{ fontSize: 10, fontWeight: 600, opacity: 0.8 }}>Growth</div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>↑ 24.8%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   FEATURES
══════════════════════════════════════════ */
const FEATURES = [
  {
    icon: "📊",
    title: "Smart Analytics",
    desc: "Gain insights with advanced analytics and real-time dashboards.",
    bg: "#fdf6ec",
    iconBg: "#fdefd4",
  },
  {
    icon: "☁️",
    title: "Cloud Integration",
    desc: "Seamless cloud-based solutions that scale with your business.",
    bg: "#edf5fb",
    iconBg: "#d3e9f7",
  },
  {
    icon: "🔒",
    title: "Secure Platform",
    desc: "Top-level security for your data with enterprise compliance.",
    bg: "#edf7f7",
    iconBg: "#c8e8ea",
  },
  {
    icon: "🎧",
    title: "24/7 Support",
    desc: "We're here for you anytime. Dedicated support around the clock.",
    bg: "#f3f0fd",
    iconBg: "#e1d8fa",
  },
];

function Features() {
  return (
    <section id="features" style={{ background: "#f7f8f9", padding: "90px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <Reveal className="text-center" style={{ textAlign: "center", marginBottom: 52 }}>
          <h2 style={{ fontSize: 34, fontWeight: 800, color: "#1e2d3d", letterSpacing: "-0.02em", marginBottom: 12 }}>
            Our Key Features
          </h2>
          <div style={{ width: 48, height: 3, background: "#1a7a7d", margin: "0 auto 14px", borderRadius: 2 }} />
          <p style={{ fontSize: 15, color: "#6b7f93", maxWidth: 440, margin: "0 auto" }}>
            Everything your business needs to grow, secured and scalable.
          </p>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 70}>
              <div className="feature-card" style={{ background: f.bg, borderColor: "transparent" }}>
                {/* Icon box */}
                <div style={{
                  width: 64, height: 64, borderRadius: 14, background: f.iconBg,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 28, marginBottom: 20,
                }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1e2d3d", marginBottom: 10 }}>{f.title}</h3>
                <p style={{ fontSize: 13.5, color: "#6b7f93", lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   ABOUT
══════════════════════════════════════════ */
function About() {
  const perks = [
    "10+ years of industry expertise",
    "Trusted by 500+ global companies",
    "ISO 27001 certified security",
    "Round-the-clock dedicated support",
  ];

  return (
    <section id="about" style={{ background: "#fff", padding: "90px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
        {/* Text */}
        <Reveal>
          <span className="section-tag">About Us</span>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#1a7a7d", marginBottom: 10 }}>Driving Your Business Forward</div>
          <h2 style={{ fontSize: 34, fontWeight: 800, color: "#1e2d3d", letterSpacing: "-0.02em", marginBottom: 18, lineHeight: 1.2 }}>
            About Us
          </h2>
          <p style={{ fontSize: 15, color: "#6b7f93", lineHeight: 1.75, marginBottom: 28 }}>
            We provide innovative solutions to help your business grow and thrive.
            Our team of experts is dedicated to your success — from onboarding
            to scaling at enterprise level.
          </p>
          <ul style={{ listStyle: "none", marginBottom: 36 }}>
            {perks.map(p => (
              <li key={p} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 13, fontSize: 14, color: "#3d5066", fontWeight: 500 }}>
                <span style={{ width: 20, height: 20, borderRadius: "50%", background: "#1a7a7d", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5.5L4 7.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                {p}
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-primary">Work With Us →</a>
        </Reveal>

        {/* Visual */}
        <Reveal delay={100}>
          <div style={{
            borderRadius: 20, overflow: "hidden",
            background: "linear-gradient(135deg, #e8f4f5 0%, #d6ecee 100%)",
            padding: 36, position: "relative",
            boxShadow: "0 16px 48px rgba(26,122,125,0.12)",
          }}>
            {/* Team scene */}
            <div style={{ textAlign: "center", fontSize: 72, marginBottom: 20 }}>🤝</div>
            {/* Stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { label: "Projects Done", val: "1,240", color: "#1a7a7d" },
                { label: "Team Members", val: "86", color: "#2d6a8f" },
                { label: "Countries", val: "32", color: "#1a7a7d" },
                { label: "Awards Won", val: "18", color: "#2d6a8f" },
              ].map(s => (
                <div key={s.label} style={{ background: "#fff", borderRadius: 12, padding: "16px 18px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.val}</div>
                  <div style={{ fontSize: 12, color: "#8a9eb2", marginTop: 3, fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
            {/* Badge */}
            <div style={{
              marginTop: 14, background: "#1a7a7d", borderRadius: 12,
              padding: "12px 18px", color: "#fff", display: "flex",
              alignItems: "center", gap: 10,
            }}>
              <span style={{ fontSize: 22 }}>🏆</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>Voted #1 Business Platform</div>
                <div style={{ fontSize: 11, opacity: 0.8 }}>2024 Industry Awards</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   TESTIMONIALS
══════════════════════════════════════════ */
const TESTIMONIALS = [
  {
    name: "John D.",
    role: "CEO, TechCorp",
    text: "Excellent service and outstanding results! BrandName transformed our operations within weeks.",
    initials: "JD",
    color: "#1a7a7d",
  },
  {
    name: "Sarah L.",
    role: "Director, GrowthCo",
    text: "Highly recommend this team! The platform is intuitive, powerful, and backed by amazing support.",
    initials: "SL",
    color: "#2d6a8f",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" style={{ background: "#f7f8f9", padding: "90px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 52 }}>
          <h2 style={{ fontSize: 34, fontWeight: 800, color: "#1e2d3d", letterSpacing: "-0.02em", marginBottom: 12 }}>
            What Our Clients Say
          </h2>
          <div style={{ width: 48, height: 3, background: "#1a7a7d", margin: "0 auto 14px", borderRadius: 2 }} />
          <p style={{ fontSize: 15, color: "#6b7f93" }}>Real feedback from real businesses.</p>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, maxWidth: 840, margin: "0 auto" }}>
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <div className="testimonial-card">
                {/* Quote mark */}
                <div style={{ fontSize: 40, color: "#d6e8ea", fontFamily: "Georgia", lineHeight: 1, marginBottom: 12 }}>"</div>
                <p style={{ fontSize: 14.5, color: "#3d5066", lineHeight: 1.7, marginBottom: 20 }}>{t.text}</p>
                {/* Author */}
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: "50%",
                    background: t.color, color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 700, flexShrink: 0,
                  }}>
                    {t.initials}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#1e2d3d" }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#8a9eb2", marginTop: 1 }}>{t.role}</div>
                  </div>
                </div>
              </div>
              {/* Tail avatar row */}
              <div style={{ marginTop: 18, paddingLeft: 14, display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: t.color, color: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 700,
                }}>
                  {t.initials}
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1e2d3d" }}>{t.name}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   CONTACT
══════════════════════════════════════════ */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" style={{ background: "#fff", padding: "90px 0" }}>
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 32px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 44 }}>
          <h2 style={{ fontSize: 34, fontWeight: 800, color: "#1e2d3d", letterSpacing: "-0.02em", marginBottom: 12 }}>
            Get In Touch
          </h2>
          <div style={{ width: 48, height: 3, background: "#1a7a7d", margin: "0 auto 14px", borderRadius: 2 }} />
          <p style={{ fontSize: 15, color: "#6b7f93" }}>
            Have a question or ready to get started? We'd love to hear from you.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div style={{ background: "#fff", border: "1px solid #e4ecf1", borderRadius: 20, padding: 40, boxShadow: "0 8px 32px rgba(0,0,0,0.06)" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#1e2d3d", marginBottom: 8 }}>Message Sent!</div>
                <div style={{ fontSize: 14, color: "#6b7f93" }}>We'll get back to you within 24 hours.</div>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <input
                  type="text" required placeholder="Your Name"
                  value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                />
                <input
                  type="email" required placeholder="Your Email"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                />
                <textarea
                  rows={5} required placeholder="Your Message"
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                />
                <button type="submit" className="btn-primary" style={{ padding: "14px", fontSize: 15, marginTop: 4 }}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   FOOTER
══════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{ background: "#1e2d3d", color: "#fff", padding: "60px 0 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1.5fr", gap: 48, paddingBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "#1a7a7d", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="9 22 9 12 15 12 15 22" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span style={{ fontWeight: 700, fontSize: 16 }}>BrandName</span>
            </div>
            <p style={{ fontSize: 13, color: "#8fa3b8", lineHeight: 1.7, maxWidth: 220 }}>
              Empowering businesses with innovative solutions and cutting-edge technology since 2014.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>Quick Links</div>
            {["Home", "Features", "About", "Contact"].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="footer-link">{l}</a>
            ))}
          </div>

          {/* Services */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>Services</div>
            {["Consulting", "Development", "Support", "Analytics"].map(l => (
              <a key={l} href="#" className="footer-link">{l}</a>
            ))}
          </div>

          {/* Social + Contact */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>Follow Us</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
              {[
                { label: "f", bg: "#1877f2" },
                { label: "𝕏", bg: "#14171a" },
                { label: "in", bg: "#0a66c2" },
                { label: "▶", bg: "#ff0000" },
              ].map(s => (
                <a key={s.label} href="#" className="social-icon" style={{ background: s.bg }}>{s.label}</a>
              ))}
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>Contact Us</div>
            <div style={{ fontSize: 13, color: "#8fa3b8", marginBottom: 6 }}>hello@brandname.com</div>
            <div style={{ fontSize: 13, color: "#8fa3b8" }}>+1 (800) 123-4567</div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "20px 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <p style={{ fontSize: 12.5, color: "#6b7f93", textAlign: "center" }}>
            © 2024 BrandName. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════
   ROOT
══════════════════════════════════════════ */
export default function Page() {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .desktop-cta { display: none !important; }
          .hamburger { display: block !important; }
          section > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          section > div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: 1fr 1fr !important;
          }
          footer > div > div[style*="grid-template-columns"] {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 520px) {
          section > div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: 1fr !important;
          }
          section > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}