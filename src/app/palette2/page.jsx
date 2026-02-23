'use client';

import { useState, useEffect, useRef } from "react";

/*
  PALETTE 2
  Base        : #ffffff
  Primary     : #4a9ead  (teal/blue-teal)
  Dark Accent : #0d2137  (dark navy)
  Secondary   : #eeefd4  (cream/light yellow-green)
  Highlight   : #1a6b7a  (deep teal)
  Text        : #000000
*/

const P = {
  base: "#ffffff",
  primary: "#4a9ead",
  dark: "#0d2137",
  secondary: "#eeefd4",
  highlight: "#1a6b7a",
  text: "#000000",
  textMuted: "#3a4a5a",
  textLight: "#7a8a9a",
  bg: "#f5f8fa",
  border: "#dde8ed",
  cardBg: "#fff",
  heroBg: "#f0f8fa",
};

function useInView() {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.1 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, v];
}

function Reveal({ children, delay = 0, style = {} }) {
  const [ref, v] = useInView();
  return (
    <div ref={ref} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(24px)", transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

/* ── NAVBAR ─────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const links = ["Home", "Features", "About", "Testimonials", "Contact"];

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(255,255,255,0.97)" : "#fff",
      borderBottom: `1px solid ${P.border}`,
      backdropFilter: scrolled ? "blur(10px)" : "none",
      transition: "all 0.3s",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        {/* Logo */}
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: P.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="9 22 9 12 15 12 15 22" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={{ fontWeight: 800, fontSize: 17, color: P.dark, letterSpacing: "-0.01em" }}>BrandName</span>
        </a>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: 36 }} className="p2-desktop-nav">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 14, fontWeight: 500, color: P.textMuted, textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = P.highlight}
              onMouseLeave={e => e.target.style.color = P.textMuted}
            >{l}</a>
          ))}
        </div>

        {/* CTA */}
        <a href="#contact" className="p2-desktop-cta" style={{
          background: P.primary, color: "#fff", fontWeight: 700, fontSize: 14,
          padding: "10px 24px", borderRadius: 8, textDecoration: "none",
          transition: "background 0.2s, transform 0.15s",
        }}
          onMouseEnter={e => { e.target.style.background = P.highlight; e.target.style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { e.target.style.background = P.primary; e.target.style.transform = ""; }}
        >Get Started</a>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} className="p2-hamburger"
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 4, flexDirection: "column", gap: 5 }}>
          {[0,1,2].map(i => <div key={i} style={{ width: 22, height: 2, background: P.dark, borderRadius: 2 }} />)}
        </button>
      </div>

      {open && (
        <div style={{ background: "#fff", borderTop: `1px solid ${P.border}`, padding: "14px 32px 20px" }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              style={{ display: "block", padding: "10px 0", fontSize: 14, fontWeight: 500, color: P.textMuted, borderBottom: `1px solid ${P.border}`, textDecoration: "none" }}>{l}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} style={{ display: "block", marginTop: 14, background: P.primary, color: "#fff", textAlign: "center", padding: "12px", borderRadius: 8, fontWeight: 700, textDecoration: "none" }}>Get Started</a>
        </div>
      )}
    </nav>
  );
}

/* ── HERO ───────────────────────────────── */
function Hero() {
  return (
    <section id="home" style={{ paddingTop: 64, background: P.heroBg, overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }} className="p2-hero-grid">
        {/* Left */}
        <div style={{ animation: "p2FadeUp 0.65s ease both" }}>
          <style>{`@keyframes p2FadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }`}</style>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(74,158,173,0.1)", color: P.highlight, fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 100, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: P.primary, display: "inline-block" }} />
            New: AI-Powered Analytics
          </div>
          <h1 style={{ fontSize: "clamp(34px, 5vw, 54px)", fontWeight: 900, color: P.dark, lineHeight: 1.1, letterSpacing: "-0.025em", marginBottom: 20 }}>
            Innovative Solutions<br /><span style={{ color: P.primary }}>for Your Business</span>
          </h1>
          <p style={{ fontSize: 16, color: P.textMuted, lineHeight: 1.75, marginBottom: 36, maxWidth: 420 }}>
            Empowering your success with cutting-edge strategies and intelligent tools built for the modern enterprise.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="#contact" style={{ background: P.primary, color: "#fff", fontWeight: 700, fontSize: 15, padding: "13px 30px", borderRadius: 8, textDecoration: "none", transition: "all 0.2s" }}
              onMouseEnter={e => e.target.style.background = P.highlight}
              onMouseLeave={e => e.target.style.background = P.primary}
            >Get Started →</a>
            <a href="#features" style={{ background: "transparent", color: P.dark, fontWeight: 600, fontSize: 15, padding: "13px 30px", borderRadius: 8, border: `1.5px solid ${P.border}`, textDecoration: "none", transition: "all 0.2s" }}
              onMouseEnter={e => { e.target.style.borderColor = P.primary; e.target.style.color = P.primary; }}
              onMouseLeave={e => { e.target.style.borderColor = P.border; e.target.style.color = P.dark; }}
            >See Features</a>
          </div>
          {/* Stats */}
          <div style={{ display: "flex", gap: 36, marginTop: 52, paddingTop: 32, borderTop: `1px solid ${P.border}` }}>
            {[["500+","Happy Clients"],["98%","Satisfaction"],["10+","Years Exp."]].map(([v,l]) => (
              <div key={l}>
                <div style={{ fontSize: 26, fontWeight: 900, color: P.primary }}>{v}</div>
                <div style={{ fontSize: 12, color: P.textLight, marginTop: 2, fontWeight: 500 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — dashboard illustration */}
        <div style={{ display: "flex", justifyContent: "center", animation: "p2FadeUp 0.65s ease 0.15s both" }}>
          <div style={{ position: "relative", width: "100%", maxWidth: 440 }}>
            <div style={{ width: 400, height: 400, borderRadius: "50%", background: `linear-gradient(135deg, #d8eef2 0%, ${P.secondary} 100%)`, margin: "0 auto", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* Main dashboard card */}
              <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 20px 50px rgba(13,33,55,0.12)", width: 240 }}>
                <div style={{ fontSize: 11, color: P.textLight, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Revenue Growth</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: P.dark, marginBottom: 16 }}>$84.2K</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 64 }}>
                  {[35, 58, 42, 75, 55, 90, 68].map((h, i) => (
                    <div key={i} style={{ flex: 1, borderRadius: "3px 3px 0 0", height: `${h}%`, background: i === 5 ? P.primary : i === 3 ? P.highlight : "#c8e6ea" }} />
                  ))}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 10, color: P.textLight }}>
                  {["M","T","W","T","F","S","S"].map((d,i) => <span key={i}>{d}</span>)}
                </div>
                <div style={{ marginTop: 12, display: "flex", alignItems: "center", justifyContent: "space-between", background: P.heroBg, borderRadius: 8, padding: "8px 12px" }}>
                  <span style={{ fontSize: 12, color: P.textMuted }}>vs last month</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: P.primary }}>↑ 24.8%</span>
                </div>
              </div>

              {/* Floating badges */}
              <div style={{ position: "absolute", top: 20, right: -10, background: P.secondary, borderRadius: 12, padding: "8px 14px", boxShadow: "0 4px 16px rgba(74,158,173,0.2)", border: `1px solid ${P.border}` }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: P.dark }}>🚀 Live Data</div>
              </div>
              <div style={{ position: "absolute", bottom: 30, left: -10, background: P.primary, borderRadius: 12, padding: "10px 14px", boxShadow: "0 4px 16px rgba(74,158,173,0.4)", color: "#fff" }}>
                <div style={{ fontSize: 10, fontWeight: 600, opacity: 0.85 }}>New Clients</div>
                <div style={{ fontSize: 18, fontWeight: 900 }}>+124</div>
              </div>
              <div style={{ position: "absolute", top: 60, left: -20, background: "#fff", borderRadius: 12, padding: "10px 14px", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
                <div style={{ fontSize: 10, color: P.textLight, marginBottom: 4 }}>Goal Progress</div>
                <div style={{ width: 80, height: 6, background: "#d8eef2", borderRadius: 3 }}>
                  <div style={{ width: "72%", height: "100%", background: P.primary, borderRadius: 3 }} />
                </div>
                <div style={{ fontSize: 11, fontWeight: 700, color: P.primary, marginTop: 4 }}>72% reached</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── FEATURES ───────────────────────────── */
const FEATURES = [
  { icon: "📊", title: "Smart Analytics", desc: "Gain insights with advanced analytics and real-time dashboards.", bg: P.secondary, iconBg: "#e0e8c8" },
  { icon: "☁️", title: "Cloud Integration", desc: "Seamless cloud-based solutions that scale effortlessly.", bg: "#e4f4f7", iconBg: "#c0dfe6" },
  { icon: "🔒", title: "Secure Platform", desc: "Enterprise-grade security for your most sensitive data.", bg: "#e8f0f5", iconBg: "#c8d8e4" },
  { icon: "🎧", title: "24/7 Support", desc: "Dedicated support team available around the clock.", bg: P.secondary, iconBg: "#d8e8c0" },
];

function Features() {
  return (
    <section id="features" style={{ background: P.bg, padding: "90px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 52 }}>
          <h2 style={{ fontSize: 34, fontWeight: 800, color: P.dark, letterSpacing: "-0.02em", marginBottom: 10 }}>Our Key Features</h2>
          <div style={{ width: 48, height: 3, background: P.primary, margin: "0 auto 14px", borderRadius: 2 }} />
          <p style={{ fontSize: 15, color: P.textMuted, maxWidth: 440, margin: "0 auto" }}>Everything your business needs to grow — secured and scalable.</p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }} className="p2-features-grid">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 70}>
              <div style={{ background: f.bg, borderRadius: 16, border: "1px solid transparent", padding: "28px 24px", cursor: "default", transition: "transform 0.25s, box-shadow 0.25s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(74,158,173,0.12)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
              >
                <div style={{ width: 64, height: 64, borderRadius: 14, background: f.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 20 }}>{f.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: P.dark, marginBottom: 10 }}>{f.title}</h3>
                <p style={{ fontSize: 13.5, color: P.textMuted, lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── ABOUT ──────────────────────────────── */
function About() {
  const perks = ["10+ years of industry expertise", "Trusted by 500+ global companies", "ISO 27001 certified security", "Round-the-clock dedicated support"];
  return (
    <section id="about" style={{ background: P.base, padding: "90px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }} className="p2-about-grid">
        <Reveal>
          <div style={{ display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: P.primary, background: "rgba(74,158,173,0.1)", padding: "4px 12px", borderRadius: 100, marginBottom: 14 }}>About Us</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: P.primary, marginBottom: 10 }}>Driving Your Business Forward</div>
          <h2 style={{ fontSize: 34, fontWeight: 800, color: P.dark, letterSpacing: "-0.02em", marginBottom: 18, lineHeight: 1.2 }}>About Us</h2>
          <p style={{ fontSize: 15, color: P.textMuted, lineHeight: 1.8, marginBottom: 28 }}>
            We provide innovative solutions to help your business grow and thrive. Our team of experts is dedicated to your success — from onboarding to scaling at enterprise level.
          </p>
          <ul style={{ listStyle: "none", marginBottom: 36 }}>
            {perks.map(p => (
              <li key={p} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 13, fontSize: 14, color: P.textMuted, fontWeight: 500 }}>
                <span style={{ width: 22, height: 22, borderRadius: "50%", background: P.primary, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 5.5L4.5 8L9 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                {p}
              </li>
            ))}
          </ul>
          <a href="#contact" style={{ display: "inline-flex", background: P.primary, color: "#fff", fontWeight: 700, fontSize: 14, padding: "12px 28px", borderRadius: 8, textDecoration: "none", transition: "all 0.2s" }}
            onMouseEnter={e => e.target.style.background = P.highlight} onMouseLeave={e => e.target.style.background = P.primary}>
            Work With Us →
          </a>
        </Reveal>
        <Reveal delay={100}>
          <div style={{ borderRadius: 20, background: `linear-gradient(135deg, #d8eef2 0%, ${P.secondary} 100%)`, padding: 32, boxShadow: "0 16px 48px rgba(74,158,173,0.12)" }}>
            <div style={{ textAlign: "center", fontSize: 64, marginBottom: 20 }}>🤝</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
              {[["1,240","Projects Done",P.primary],["86","Team Members",P.highlight],["32","Countries",P.primary],["18","Awards",P.highlight]].map(([v,l,c]) => (
                <div key={l} style={{ background: "#fff", borderRadius: 12, padding: "16px 18px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: c }}>{v}</div>
                  <div style={{ fontSize: 12, color: P.textLight, marginTop: 3, fontWeight: 500 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ background: P.primary, borderRadius: 12, padding: "12px 18px", color: "#fff", display: "flex", alignItems: "center", gap: 10 }}>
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

/* ── TESTIMONIALS ───────────────────────── */
const TESTIMONIALS = [
  { name: "John D.", role: "CEO, TechCorp", text: "Excellent service and outstanding results! BrandName transformed our operations completely.", initials: "JD", color: P.primary },
  { name: "Sarah L.", role: "Director, GrowthCo", text: "Highly recommend this team! The platform is intuitive, powerful, and backed by amazing support.", initials: "SL", color: P.highlight },
];

function Testimonials() {
  return (
    <section id="testimonials" style={{ background: P.bg, padding: "90px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 52 }}>
          <h2 style={{ fontSize: 34, fontWeight: 800, color: P.dark, letterSpacing: "-0.02em", marginBottom: 10 }}>What Our Clients Say</h2>
          <div style={{ width: 48, height: 3, background: P.primary, margin: "0 auto 14px", borderRadius: 2 }} />
          <p style={{ fontSize: 15, color: P.textMuted }}>Real feedback from real businesses.</p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, maxWidth: 840, margin: "0 auto" }} className="p2-testi-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <div style={{ background: P.cardBg, border: `1.5px solid ${P.border}`, borderRadius: 16, padding: 28, transition: "box-shadow 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = "0 8px 24px rgba(74,158,173,0.12)"}
                onMouseLeave={e => e.currentTarget.style.boxShadow = ""}>
                <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
                  {[...Array(5)].map((_,s) => <span key={s} style={{ color: P.primary, fontSize: 16 }}>★</span>)}
                </div>
                <p style={{ fontSize: 14.5, color: P.textMuted, lineHeight: 1.7, marginBottom: 20 }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: t.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{t.initials}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: P.dark }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: P.textLight, marginTop: 1 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CONTACT ────────────────────────────── */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3500); setForm({ name: "", email: "", message: "" }); };

  return (
    <section id="contact" style={{ background: P.base, padding: "90px 0" }}>
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 32px" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 44 }}>
          <h2 style={{ fontSize: 34, fontWeight: 800, color: P.dark, letterSpacing: "-0.02em", marginBottom: 10 }}>Get In Touch</h2>
          <div style={{ width: 48, height: 3, background: P.primary, margin: "0 auto 14px", borderRadius: 2 }} />
          <p style={{ fontSize: 15, color: P.textMuted }}>Have a question or ready to get started? We'd love to hear from you.</p>
        </Reveal>
        <Reveal delay={80}>
          <div style={{ background: P.cardBg, border: `1px solid ${P.border}`, borderRadius: 20, padding: 40, boxShadow: "0 8px 32px rgba(74,158,173,0.08)" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: P.dark, marginBottom: 8 }}>Message Sent!</div>
                <div style={{ fontSize: 14, color: P.textMuted }}>We'll get back to you within 24 hours.</div>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[{k:"name",p:"Your Name",t:"text"},{k:"email",p:"Your Email",t:"email"}].map(f => (
                  <input key={f.k} type={f.t} required placeholder={f.p} value={form[f.k]} onChange={e => setForm({...form,[f.k]:e.target.value})}
                    style={{ width: "100%", padding: "13px 16px", border: `1.5px solid ${P.border}`, borderRadius: 8, fontSize: 14, fontFamily: "Inter, sans-serif", color: P.dark, outline: "none", transition: "border-color 0.2s, box-shadow 0.2s" }}
                    onFocus={e => { e.target.style.borderColor = P.primary; e.target.style.boxShadow = "0 0 0 3px rgba(74,158,173,0.12)"; }}
                    onBlur={e => { e.target.style.borderColor = P.border; e.target.style.boxShadow = ""; }} />
                ))}
                <textarea rows={5} required placeholder="Your Message" value={form.message} onChange={e => setForm({...form,message:e.target.value})}
                  style={{ width: "100%", padding: "13px 16px", border: `1.5px solid ${P.border}`, borderRadius: 8, fontSize: 14, fontFamily: "Inter, sans-serif", color: P.dark, outline: "none", resize: "none", transition: "border-color 0.2s" }}
                  onFocus={e => { e.target.style.borderColor = P.primary; e.target.style.boxShadow = "0 0 0 3px rgba(74,158,173,0.12)"; }}
                  onBlur={e => { e.target.style.borderColor = P.border; e.target.style.boxShadow = ""; }} />
                <button type="submit" style={{ background: P.primary, color: "#fff", fontWeight: 700, fontSize: 15, padding: "14px", borderRadius: 8, border: "none", cursor: "pointer", transition: "background 0.2s", marginTop: 4 }}
                  onMouseEnter={e => e.target.style.background = P.highlight} onMouseLeave={e => e.target.style.background = P.primary}>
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

/* ── FOOTER ─────────────────────────────── */
function Footer() {
  return (
    <footer style={{ background: P.dark, color: "#fff", padding: "60px 0 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1.5fr", gap: 48, paddingBottom: 48 }} className="p2-footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: P.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="9 22 9 12 15 12 15 22" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span style={{ fontWeight: 700, fontSize: 16 }}>BrandName</span>
            </div>
            <p style={{ fontSize: 13, color: "#8fa3b8", lineHeight: 1.7, maxWidth: 220 }}>Empowering businesses with innovative solutions since 2014.</p>
          </div>
          {[["Quick Links",["Home","Features","About","Contact"]],["Services",["Consulting","Development","Support","Analytics"]]].map(([title, items]) => (
            <div key={title}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>{title}</div>
              {items.map(l => <a key={l} href="#" style={{ display: "block", fontSize: 13, color: "#8fa3b8", textDecoration: "none", marginBottom: 10, transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = P.secondary} onMouseLeave={e => e.target.style.color = "#8fa3b8"}>{l}</a>)}
            </div>
          ))}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>Follow Us</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
              {[["f","#1877f2"],["𝕏","#14171a"],["in","#0a66c2"],["▶","#ff0000"]].map(([l,bg]) => (
                <a key={l} href="#" style={{ width: 34, height: 34, borderRadius: 8, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff", textDecoration: "none", transition: "transform 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"} onMouseLeave={e => e.currentTarget.style.transform = ""}>{l}</a>
              ))}
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>Contact Us</div>
            <div style={{ fontSize: 13, color: "#8fa3b8", marginBottom: 6 }}>hello@brandname.com</div>
            <div style={{ fontSize: 13, color: "#8fa3b8" }}>+1 (800) 123-4567</div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "20px 0", textAlign: "center" }}>
          <p style={{ fontSize: 12.5, color: "#6b7f93" }}>© 2024 BrandName. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

/* ── ROOT ───────────────────────────────── */
export default function Page() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; font-family: 'Inter', sans-serif; }
        body { background: #fff; color: #000; -webkit-font-smoothing: antialiased; }
        @media (max-width: 768px) {
          .p2-desktop-nav { display: none !important; }
          .p2-desktop-cta { display: none !important; }
          .p2-hamburger { display: flex !important; }
          .p2-hero-grid, .p2-about-grid { grid-template-columns: 1fr !important; }
          .p2-features-grid { grid-template-columns: 1fr 1fr !important; }
          .p2-testi-grid { grid-template-columns: 1fr !important; }
          .p2-footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 520px) {
          .p2-features-grid { grid-template-columns: 1fr !important; }
          .p2-footer-grid { grid-template-columns: 1fr !important; }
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