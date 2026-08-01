/**
 * Every Drop — Production Landing Page
 * Static version for everydrop.io — no auth, no backend, pure React + Vite
 * Brand Canon v1.0: Inter typeface, DS hex palette, 14px radius, DS shadow
 */

import { useEffect, useRef, useState } from "react";

// ── CDN image URLs (public, no auth required) ─────────────────────────────────
const CDN = {
  heroPhone:      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663325303847/ggsrmDDIuqnfRPmD.png",
  frame01:        "https://files.manuscdn.com/user_upload_by_module/session_file/310519663325303847/ggsrmDDIuqnfRPmD.png",
  frame02:        "https://files.manuscdn.com/user_upload_by_module/session_file/310519663325303847/jQxdrSPUDPzGcqCD.png",
  frame03:        "https://files.manuscdn.com/user_upload_by_module/session_file/310519663325303847/CNJujlISRwAJnjHf.png",
  frame04:        "https://files.manuscdn.com/user_upload_by_module/session_file/310519663325303847/RYXzUOdikYeLHiMk.png",
  frame05:        "https://files.manuscdn.com/user_upload_by_module/session_file/310519663325303847/eRlnHuNpzcxbWSVV.png",
  heroBg:         "https://files.manuscdn.com/user_upload_by_module/session_file/310519663325303847/YZQfqSPQTPUvMvwO.png",
};

// ── DS tokens ─────────────────────────────────────────────────────────────────
const DS = {
  blushPink:  "#ef8fab",
  softRose:   "#f7b5c8",
  lavender:   "#bda8ee",
  sage:       "#b8ddc1",
  gold:       "#f3c66f",
  cream:      "#fffaf7",
  warmMist:   "#f8edf6",
  softLine:   "#eadde2",
  mutedMauve: "#88777e",
  warmDark:   "#342c30",
  shadow:     "0 14px 40px rgba(96,67,78,0.10)",
  shadowLg:   "0 24px 60px rgba(96,67,78,0.14)",
  radius:     "14px",
  radiusLg:   "20px",
  radiusXl:   "28px",
};

const inter = "Inter, system-ui, sans-serif";

// ── Intersection observer hook ─────────────────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ── SVG Drop mark ──────────────────────────────────────────────────────────────
function DropMark({ size = 32, color = DS.blushPink }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 48" fill="none" aria-hidden="true">
      <path d="M20 2 C20 2 4 18 4 30 C4 39.4 11.2 46 20 46 C28.8 46 36 39.4 36 30 C36 18 20 2 20 2Z" fill={color} opacity="0.92" />
      <ellipse cx="14" cy="26" rx="3" ry="5" fill="white" opacity="0.32" transform="rotate(-20 14 26)" />
    </svg>
  );
}

// ── App Store badges ───────────────────────────────────────────────────────────
function AppStoreBadge({ href = "#waitlist" }: { href?: string }) {
  return (
    <a href={href} aria-label="Download on the App Store"
      style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "12px 20px", borderRadius: 16, background: DS.warmDark, color: "white", fontFamily: inter, textDecoration: "none", boxShadow: DS.shadow, transition: "opacity 0.15s", cursor: "pointer" }}
      onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
      onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
      </svg>
      <div>
        <div style={{ fontSize: 10, opacity: 0.7, lineHeight: 1 }}>Download on the</div>
        <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>App Store</div>
      </div>
    </a>
  );
}

function PlayStoreBadge({ href = "#waitlist" }: { href?: string }) {
  return (
    <a href={href} aria-label="Get it on Google Play"
      style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "12px 20px", borderRadius: 16, background: DS.warmDark, color: "white", fontFamily: inter, textDecoration: "none", boxShadow: DS.shadow, transition: "opacity 0.15s", cursor: "pointer" }}
      onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
      onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3.18 23.76c.3.17.65.2.98.08l12.08-6.97-2.81-2.81-10.25 9.7zM.5 1.4C.19 1.72 0 2.22 0 2.87v18.26c0 .65.19 1.15.5 1.47l.08.07 10.23-10.23v-.24L.58 1.33.5 1.4zM20.13 10.3l-2.9-1.67-3.14 3.14 3.14 3.14 2.92-1.68c.83-.48.83-1.26-.02-1.93zM3.18.24L15.26 7.2l-2.81 2.81L2.2.32c.33-.13.68-.1.98.08v-.16z" fill="white"/>
      </svg>
      <div>
        <div style={{ fontSize: 10, opacity: 0.7, lineHeight: 1 }}>Get it on</div>
        <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>Google Play</div>
      </div>
    </a>
  );
}

// ── Waitlist form ──────────────────────────────────────────────────────────────
function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", borderRadius: 16, background: "rgba(184,221,193,0.25)", border: `1px solid ${DS.sage}`, color: "#4a7c59", fontFamily: inter, fontSize: 14, fontWeight: 600 }}>
        <DropMark size={18} color="#4a7c59" />
        You're on the list. We'll reach out when Every Drop is live.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
        placeholder="your@email.com"
        style={{ flex: 1, minWidth: 192, padding: "12px 16px", borderRadius: 16, fontSize: 14, outline: "none", background: "white", border: `1.5px solid ${DS.softLine}`, color: DS.warmDark, fontFamily: inter, boxShadow: "0 2px 8px rgba(96,67,78,0.06)" }}
        onFocus={e => { e.target.style.borderColor = DS.blushPink; }}
        onBlur={e => { e.target.style.borderColor = DS.softLine; }}
      />
      <button type="submit"
        style={{ padding: "12px 20px", borderRadius: 16, fontSize: 14, fontWeight: 600, background: DS.blushPink, color: "white", fontFamily: inter, border: "none", cursor: "pointer", boxShadow: `0 4px 14px rgba(239,143,171,0.35)`, whiteSpace: "nowrap" }}>
        Notify me
      </button>
    </form>
  );
}

// ── Phone shell ────────────────────────────────────────────────────────────────
function PhoneShell({ src, alt, width = 240 }: { src: string; alt: string; width?: number }) {
  const h = Math.round(width * (2190 / 1090));
  return (
    <img src={src} alt={alt} width={width} height={h} loading="lazy"
      style={{ display: "block", width, height: h, objectFit: "contain", flexShrink: 0, filter: "drop-shadow(0 24px 48px rgba(20,10,15,0.20)) drop-shadow(0 8px 16px rgba(20,10,15,0.10))" }}
    />
  );
}

// ── Screenshot feature strips ──────────────────────────────────────────────────
const slides = [
  { src: CDN.frame01, headline: "Every session.\nEvery drop. Every day.", body: "Log sessions in seconds. See your progress. Celebrate every milestone — because every drop counts, every single time.", accent: DS.blushPink, bg: DS.cream },
  { src: CDN.frame02, headline: "Log in seconds.\nOne-handed.", body: "Timer, stepper controls, and instant save. Pump output, breastfeeding, and bottle feeding — all in one place. Left side, right side, which pump, which flange.", accent: DS.blushPink, bg: DS.cream },
  { src: CDN.frame03, headline: "See your story\nunfold.", body: "Not a dashboard of numbers. Your story — told through consistency, growth, and the quiet courage of showing up every single day.", accent: DS.lavender, bg: DS.warmMist },
  { src: CDN.frame04, headline: "Every Sunday,\na moment to celebrate.", body: "Three or four warm, human observations that help you see how far you've already come. Because progress is not perfection.", accent: DS.lavender, bg: DS.warmMist },
  { src: CDN.frame05, headline: "Beautiful\nat 3am.", body: "Dark mode that feels warm, not just inverted. Large touch targets. One tap to log. Designed for the moments when you need it most.", accent: DS.blushPink, bg: "#0f1a20" },
];

function ScreenshotStrip({ slide, index }: { slide: typeof slides[0]; index: number }) {
  const { ref, inView } = useInView(0.08);
  const isEven = index % 2 === 0;
  const isDark = slide.bg === "#0f1a20";
  return (
    <div ref={ref} style={{ background: slide.bg, borderRadius: DS.radiusXl, boxShadow: isDark ? "0 24px 60px rgba(0,0,0,0.30)" : DS.shadow, border: isDark ? "1px solid rgba(255,255,255,0.07)" : `1px solid ${DS.softLine}`, overflow: "hidden", opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(40px)", transition: "opacity 0.7s, transform 0.7s", transitionDelay: `${index * 60}ms` }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }} className={`strip-row ${isEven ? "even" : "odd"}`}>
        <div style={{ flex: 1, padding: "40px 40px 32px" }}>
          <h3 style={{ fontFamily: inter, fontWeight: 700, fontSize: "clamp(26px, 4vw, 36px)", letterSpacing: "-0.025em", color: isDark ? "rgba(255,255,255,0.95)" : DS.warmDark, marginBottom: 16, whiteSpace: "pre-line", lineHeight: 1.2 }}>
            {slide.headline}
          </h3>
          <p style={{ color: isDark ? "rgba(255,255,255,0.50)" : DS.mutedMauve, maxWidth: 380, lineHeight: 1.7, fontFamily: inter, fontSize: 16 }}>
            {slide.body}
          </p>
        </div>
        <div style={{ flexShrink: 0, display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "24px 40px 0", filter: `drop-shadow(0 24px 48px rgba(96,67,78,0.15))` }}>
          <PhoneShell src={slide.src} alt={slide.headline.replace("\n", " ")} />
        </div>
      </div>
    </div>
  );
}

// ── Feature grid ───────────────────────────────────────────────────────────────
const features = [
  { accent: DS.blushPink, title: "Log in seconds", body: "Pump output, breastfeeding, and bottle feeding — all with large, thumb-friendly controls. Left side, right side, which pump, which flange." },
  { accent: DS.lavender, title: "See your progress", body: "A beautiful weekly chart that separates pump output, nursing sessions, and bottle intake. Your story, not a spreadsheet." },
  { accent: DS.gold, title: "Weekly reflections", body: "Every Sunday, a personalised reflection based on your week. Warm, human observations that always find progress." },
  { accent: DS.sage, title: "Consultant reports", body: "Share a complete summary with your lactation consultant in one tap. Everything they need to support you, in under 30 seconds." },
  { accent: DS.blushPink, title: "Track everything", body: "Medications, supplements, pumping equipment, flange sizes, and pumping schedule — all in one calm place." },
  { accent: DS.mutedMauve, title: "Designed for 3am", body: "Large touch targets. Readable in the dark. One-handed from the first tap. Dark mode that feels beautiful, not just inverted." },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const { ref, inView } = useInView(0.05);
  return (
    <div ref={ref} style={{ background: "white", borderRadius: DS.radiusLg, boxShadow: DS.shadow, border: `1px solid ${DS.softLine}`, padding: 24, opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)", transition: "opacity 0.6s, transform 0.6s", transitionDelay: `${(index % 3) * 80}ms` }}>
      <div style={{ width: 48, height: 48, borderRadius: 16, background: `${feature.accent}18`, marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <DropMark size={24} color={feature.accent} />
      </div>
      <h4 style={{ fontFamily: inter, fontWeight: 700, fontSize: 16, color: DS.warmDark, marginBottom: 8 }}>{feature.title}</h4>
      <p style={{ fontFamily: inter, fontSize: 14, color: DS.mutedMauve, lineHeight: 1.65 }}>{feature.body}</p>
    </div>
  );
}

// ── Principles ticker ──────────────────────────────────────────────────────────
const principles = [
  { icon: "✦", text: "Readable at 3am" },
  { icon: "✦", text: "One-handed design" },
  { icon: "✦", text: "Every drop counts" },
  { icon: "✦", text: "Progress, not perfection" },
  { icon: "✦", text: "Your data, always yours" },
  { icon: "✦", text: "No comparisons. Ever." },
];

// ── App Carousel ───────────────────────────────────────────────────────────────
function AppCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(0);
  const isDragging = useRef(false);
  const activeRef = useRef(active);
  activeRef.current = active;
  const count = slides.length;
  const goTo = (i: number) => setActive(Math.max(0, Math.min(count - 1, i)));

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive(prev => (prev + 1) % count), 4000);
    return () => clearInterval(id);
  }, [paused, count]);

  const onPointerDown = (e: React.PointerEvent) => { startX.current = e.clientX; isDragging.current = true; };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const delta = e.clientX - startX.current;
    if (delta < -50) goTo(activeRef.current + 1);
    else if (delta > 50) goTo(activeRef.current - 1);
  };

  return (
    <section style={{ background: DS.warmMist, padding: "80px 0 64px" }}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px", textAlign: "center", marginBottom: 48 }}>
        <p style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", color: DS.blushPink, textTransform: "uppercase", marginBottom: 12 }}>Inside the app</p>
        <h2 style={{ fontFamily: inter, fontWeight: 800, fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "-0.03em", color: DS.warmDark, marginBottom: 16 }}>See it in action.</h2>
        <p style={{ color: DS.mutedMauve, fontSize: 17, maxWidth: 480, margin: "0 auto", lineHeight: 1.65 }}>Swipe through every screen. Calm, clear, and designed for the moments that matter most.</p>
      </div>
      <div style={{ overflow: "hidden", cursor: "grab", userSelect: "none", touchAction: "pan-y" }}
        onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerLeave={onPointerUp}>
        <div style={{ display: "flex", transform: `translateX(-${active * 100}%)`, transition: "transform 0.5s cubic-bezier(0.23,1,0.32,1)", willChange: "transform" }}>
          {slides.map((slide, i) => {
            const isDark = slide.bg === "#0f1a20";
            return (
              <div key={i} style={{ flexShrink: 0, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, padding: "0 24px 32px" }} className="carousel-slide">
                <div style={{ filter: "drop-shadow(0 32px 64px rgba(20,10,15,0.20))" }}>
                  <PhoneShell src={slide.src} alt={slide.headline.replace("\n", " ")} width={240} />
                </div>
                <div style={{ maxWidth: 400, textAlign: "center" }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "4px 12px", borderRadius: 20, background: `${slide.accent}18`, border: `1px solid ${slide.accent}30`, marginBottom: 16 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: slide.accent, letterSpacing: "0.06em", textTransform: "uppercase" }}>{i + 1} / {count}</span>
                  </div>
                  <h3 style={{ fontFamily: inter, fontWeight: 800, fontSize: "clamp(24px, 4vw, 36px)", letterSpacing: "-0.03em", color: isDark ? "rgba(255,255,255,0.95)" : DS.warmDark, marginBottom: 16, whiteSpace: "pre-line", lineHeight: 1.2 }}>{slide.headline}</h3>
                  <p style={{ color: isDark ? "rgba(255,255,255,0.55)" : DS.mutedMauve, lineHeight: 1.7, fontFamily: inter, fontSize: 16 }}>{slide.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Dots */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 32 }}>
        {slides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`}
            style={{ width: i === active ? 24 : 8, height: 8, borderRadius: 4, background: i === active ? DS.blushPink : DS.softLine, border: "none", cursor: "pointer", transition: "all 0.3s cubic-bezier(0.23,1,0.32,1)", padding: 0 }} />
        ))}
      </div>
      {/* Arrows */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginTop: 24 }}>
        <button onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous"
          style={{ width: 44, height: 44, borderRadius: 22, background: active === 0 ? DS.softLine : "white", border: `1px solid ${DS.softLine}`, cursor: active === 0 ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", opacity: active === 0 ? 0.4 : 1, transition: "all 0.2s", boxShadow: DS.shadow }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M11 4L6 9l5 5" stroke={DS.warmDark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <button onClick={() => goTo(active + 1)} disabled={active === count - 1} aria-label="Next"
          style={{ width: 44, height: 44, borderRadius: 22, background: active === count - 1 ? DS.softLine : DS.blushPink, border: "none", cursor: active === count - 1 ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", opacity: active === count - 1 ? 0.4 : 1, transition: "all 0.2s", boxShadow: `0 4px 14px rgba(239,143,171,0.35)` }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M7 4l5 5-5 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
    </section>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useInView(0.01);
  const principlesRef = useInView(0.1);
  const ctaRef = useInView(0.1);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ minHeight: "100vh", overflowX: "hidden", background: DS.cream, fontFamily: inter }}>

      {/* ── Nav ──────────────────────────────────────────────────────────── */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 24px", background: scrolled ? "rgba(255,250,247,0.94)" : "rgba(255,250,247,0.72)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderBottom: scrolled ? `1px solid ${DS.softLine}` : "1px solid transparent", transition: "all 0.3s" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <DropMark size={24} color={DS.blushPink} />
          <span style={{ fontFamily: inter, fontSize: 17, fontWeight: 700, color: DS.warmDark, letterSpacing: "-0.03em" }}>Every Drop</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 12, fontWeight: 600, padding: "6px 12px", background: DS.warmMist, color: DS.blushPink, borderRadius: DS.radius, border: `1px solid ${DS.softLine}` }}>Coming soon</span>
          <a href="#waitlist" style={{ fontSize: 14, fontWeight: 600, padding: "8px 16px", background: DS.blushPink, color: "white", borderRadius: DS.radius, boxShadow: `0 4px 14px rgba(239,143,171,0.35)`, fontFamily: inter, textDecoration: "none", transition: "opacity 0.15s" }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")} onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
            Join the waitlist
          </a>
        </div>
      </nav>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 96, paddingBottom: 64, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${CDN.heroBg})`, backgroundSize: "cover", backgroundPosition: "center right", opacity: 0.22 }} />
        <div style={{ position: "absolute", top: 80, right: 0, width: 600, height: 600, borderRadius: "50%", opacity: 0.25, pointerEvents: "none", background: `radial-gradient(circle, ${DS.blushPink}, transparent)`, filter: "blur(80px)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 384, height: 384, borderRadius: "50%", opacity: 0.15, pointerEvents: "none", background: `radial-gradient(circle, ${DS.lavender}, transparent)`, filter: "blur(60px)" }} />
        <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 1152, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 48 }} className="hero-inner">
            {/* Left: copy */}
            <div ref={heroRef.ref} style={{ flex: 1, opacity: heroRef.inView ? 1 : 0, transform: heroRef.inView ? "translateY(0)" : "translateY(32px)", transition: "opacity 0.7s, transform 0.7s", textAlign: "center" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 20, background: "rgba(239,143,171,0.12)", border: "1px solid rgba(239,143,171,0.25)", marginBottom: 24 }}>
                <DropMark size={14} color={DS.blushPink} />
                <span style={{ fontSize: 12, fontWeight: 600, color: DS.blushPink, letterSpacing: "0.04em" }}>BREASTFEEDING &amp; PUMPING COMPANION</span>
              </div>
              <h1 style={{ fontFamily: inter, fontWeight: 800, fontSize: "clamp(38px, 6vw, 64px)", letterSpacing: "-0.035em", color: DS.warmDark, marginBottom: 24, lineHeight: 1.1 }}>
                Your feeding journey,{" "}
                <span style={{ color: DS.blushPink }}>beautifully tracked.</span>
              </h1>
              <p style={{ fontSize: "clamp(16px, 2vw, 18px)", marginBottom: 32, lineHeight: 1.65, color: DS.mutedMauve, maxWidth: 520, margin: "0 auto 32px" }}>
                Every Drop is the calm companion that helps you log sessions in seconds, understand your progress, and feel confident in your feeding journey — on your terms, at your pace.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginBottom: 24 }}>
                <AppStoreBadge />
                <PlayStoreBadge />
              </div>
              <p style={{ fontSize: 12, color: DS.mutedMauve, fontFamily: inter }}>Coming soon to App Store &amp; Google Play. Join the waitlist below.</p>
            </div>
            {/* Right: hero phone */}
            <div style={{ flexShrink: 0, position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, pointerEvents: "none", borderRadius: "50%", background: `radial-gradient(circle, ${DS.blushPink}44 0%, ${DS.lavender}22 50%, transparent 80%)`, filter: "blur(50px)", transform: "scale(1.5)" }} />
              <div style={{ position: "relative", filter: `drop-shadow(0 40px 80px rgba(96,67,78,0.22))` }}>
                <PhoneShell src={CDN.heroPhone} alt="Every Drop home screen" width={280} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Principles ticker ─────────────────────────────────────────────── */}
      <div style={{ background: DS.blushPink, overflow: "hidden", padding: "14px 0" }}>
        <div style={{ display: "flex", gap: 40, whiteSpace: "nowrap", animation: "marquee 28s linear infinite" }}>
          {[...principles, ...principles, ...principles].map((p, i) => (
            <span key={i} style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, color: "white", display: "inline-flex", alignItems: "center", gap: 8 }}>
              {p.icon} {p.text}
              <span style={{ opacity: 0.4, marginLeft: 16 }}>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Screenshot feature strips ─────────────────────────────────────── */}
      <section style={{ padding: "80px 24px", maxWidth: 1152, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h2 style={{ fontFamily: inter, fontWeight: 800, fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "-0.03em", color: DS.warmDark, marginBottom: 16 }}>
            Everything you need.{" "}
            <span style={{ color: DS.blushPink }}>Nothing you don't.</span>
          </h2>
          <p style={{ color: DS.mutedMauve, fontSize: 17, maxWidth: 520, margin: "0 auto", lineHeight: 1.65 }}>
            Designed for exhausted parents with one free hand, readable at 3am, and built around one idea: every drop counts.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {slides.map((slide, i) => <ScreenshotStrip key={i} slide={slide} index={i} />)}
        </div>
      </section>

      {/* ── App Carousel ─────────────────────────────────────────────────── */}
      <AppCarousel />

      {/* ── Feature grid ─────────────────────────────────────────────────── */}
      <section style={{ background: DS.warmMist, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontFamily: inter, fontWeight: 800, fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "-0.03em", color: DS.warmDark, marginBottom: 16 }}>Built for your journey.</h2>
            <p style={{ color: DS.mutedMauve, fontSize: 17, maxWidth: 480, margin: "0 auto" }}>
              Whether you're exclusively pumping, breastfeeding, mixed feeding, relactating, or navigating a NICU journey — Every Drop meets you where you are.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {features.map((f, i) => <FeatureCard key={i} feature={f} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── Social proof ─────────────────────────────────────────────────── */}
      <section style={{ background: DS.warmMist, padding: "80px 24px", borderTop: `1px solid ${DS.softLine}` }}>
        <div style={{ maxWidth: 1024, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", color: DS.blushPink, textTransform: "uppercase", marginBottom: 12 }}>From our beta community</p>
            <h2 style={{ fontFamily: inter, fontWeight: 800, fontSize: "clamp(28px, 4vw, 40px)", letterSpacing: "-0.03em", color: DS.warmDark }}>Parents who've been there.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {[
              { quote: "I finally stopped feeling guilty about every session. Every Drop helped me see I was doing more than I thought.", name: "Sarah M.", detail: "Exclusive pumping, 4 months" },
              { quote: "The Sunday reflections are the only thing that made me feel seen during the hardest weeks of my life.", name: "Priya K.", detail: "Breastfeeding + pumping" },
              { quote: "My lactation consultant said it was the most useful report she'd ever received from a client. That meant everything.", name: "Emma R.", detail: "NICU journey, 6 weeks" },
            ].map((t, i) => (
              <div key={i} style={{ padding: 28, borderRadius: 24, background: "white", border: `1px solid ${DS.softLine}`, boxShadow: DS.shadow }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                  {[0,1,2,3,4].map(s => <svg key={s} width="14" height="14" viewBox="0 0 14 14" fill={DS.gold} aria-hidden="true"><path d="M7 1l1.5 3.5H12l-2.8 2 1 3.5L7 8.2 3.8 10l1-3.5L2 4.5h3.5z"/></svg>)}
                </div>
                <p style={{ fontFamily: inter, fontSize: 15, lineHeight: 1.65, color: DS.warmDark, marginBottom: 16, fontStyle: "italic" }}>"{t.quote}"</p>
                <p style={{ fontFamily: inter, fontSize: 13, fontWeight: 700, color: DS.warmDark }}>{t.name}</p>
                <p style={{ fontFamily: inter, fontSize: 12, color: DS.mutedMauve }}>{t.detail}</p>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 24, fontFamily: inter, fontSize: 12, color: DS.mutedMauve }}>Quotes from our closed beta. Names changed for privacy.</p>
        </div>
      </section>

      {/* ── Quote / philosophy ────────────────────────────────────────────── */}
      <section ref={principlesRef.ref} style={{ padding: "96px 24px", textAlign: "center", background: DS.cream, opacity: principlesRef.inView ? 1 : 0, transform: principlesRef.inView ? "translateY(0)" : "translateY(32px)", transition: "opacity 0.7s, transform 0.7s" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <DropMark size={48} color={DS.blushPink} />
          <blockquote style={{ fontFamily: inter, fontWeight: 700, fontSize: "clamp(24px, 4vw, 36px)", letterSpacing: "-0.025em", color: DS.warmDark, marginTop: 32, marginBottom: 24, lineHeight: 1.3 }}>
            "Our job isn't to remind parents what they haven't done. Our job is to help them see how far they've already come."
          </blockquote>
          <p style={{ color: DS.mutedMauve, fontSize: 15, fontFamily: inter }}>Every Drop — Mission Statement</p>
        </div>
      </section>

      {/* ── Waitlist CTA ─────────────────────────────────────────────────── */}
      <section id="waitlist" ref={ctaRef.ref} style={{ padding: "80px 24px", background: `linear-gradient(135deg, #fce8ef 0%, ${DS.warmMist} 50%, #ede4f8 100%)`, opacity: ctaRef.inView ? 1 : 0, transform: ctaRef.inView ? "translateY(0)" : "translateY(32px)", transition: "opacity 0.7s, transform 0.7s" }}>
        <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 20, background: "rgba(239,143,171,0.15)", border: "1px solid rgba(239,143,171,0.3)", marginBottom: 24 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: DS.blushPink, letterSpacing: "0.04em" }}>COMING SOON TO APP STORE &amp; GOOGLE PLAY</span>
          </div>
          <h2 style={{ fontFamily: inter, fontWeight: 800, fontSize: "clamp(32px, 5vw, 48px)", letterSpacing: "-0.03em", color: DS.warmDark, marginBottom: 16 }}>Your calm companion is almost here.</h2>
          <p style={{ color: DS.mutedMauve, fontSize: 16, lineHeight: 1.65, fontFamily: inter, marginBottom: 32 }}>
            Every Drop is almost here. Join the waitlist and we'll send you a gentle nudge the moment it's ready — so you don't miss a drop.
          </p>
          <WaitlistForm />
          <p style={{ marginTop: 20, fontSize: 12, color: DS.mutedMauve, fontFamily: inter }}>No spam. No pressure. Just one email when we're ready.</p>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer style={{ background: DS.warmDark, padding: "40px 24px 32px" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <DropMark size={20} color={DS.blushPink} />
            <span style={{ fontFamily: inter, fontSize: 15, fontWeight: 700, color: "white", letterSpacing: "-0.02em" }}>Every Drop</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <a href="/privacy" style={{ fontFamily: inter, fontSize: 13, color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Privacy Policy</a>
            <a href="/terms" style={{ fontFamily: inter, fontSize: 13, color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Terms of Service</a>
          </div>
          <p style={{ fontFamily: inter, fontSize: 12, color: "rgba(255,255,255,0.35)" }}>© 2026 Every Drop. Every drop counts.</p>
        </div>
      </footer>

      {/* ── Responsive styles ─────────────────────────────────────────────── */}
      <style>{`
        @media (min-width: 1024px) {
          .hero-inner { flex-direction: row !important; text-align: left !important; }
          .hero-inner > div:first-child { text-align: left !important; }
          .hero-inner > div:first-child > div:first-child { justify-content: flex-start !important; }
          .hero-inner > div:first-child p { margin-left: 0 !important; margin-right: 0 !important; }
          .hero-inner > div:first-child > div:nth-child(4) { justify-content: flex-start !important; }
          .strip-row { flex-direction: row !important; }
          .strip-row.odd { flex-direction: row-reverse !important; }
          .strip-row > div:first-child { padding: 56px !important; }
          .strip-row > div:last-child { padding: 0 48px 0 !important; }
          .carousel-slide { flex-direction: row !important; gap: 64px !important; padding: 0 96px 0 !important; }
          .carousel-slide > div:last-child { text-align: left !important; }
        }
      `}</style>
    </div>
  );
}
