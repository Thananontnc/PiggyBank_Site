"use client";

import { useState } from "react";
import Link from "next/link";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const px = (name) => `${BASE}/pixel/${name.endsWith(".svg") ? name : name + ".svg"}`;
const ss = (name) => `${BASE}/screenshots/${name.endsWith(".png") ? name : name + ".png"}`;

/* ── pixel sprite ───────────────────────────────────────────────── */
function Spr({ name, size = 40, anim, filter, opacity, style = {} }) {
  return (
    <img src={px(name)} width={size} height={size} alt=""
      style={{
        imageRendering: "pixelated",
        animation: anim,
        filter,
        opacity,
        display: "block",
        ...style,
      }}
    />
  );
}

/* ── absolute pixel deco ────────────────────────────────────────── */
function D({ name, size, top, bottom, left, right, anim, filter, opacity = 1, zIndex = 0 }) {
  return (
    <img src={px(name)} width={size} height={size} alt=""
      style={{
        position: "absolute", imageRendering: "pixelated", pointerEvents: "none",
        top, bottom, left, right, zIndex, opacity,
        animation: anim, filter,
      }}
    />
  );
}

/* ── wavy grass SVG divider ─────────────────────────────────────── */
function GrassDivider({ fill = "#f0f7e6", flip = false, tall = false }) {
  const h = tall ? 64 : 48;
  return (
    <div style={{ lineHeight: 0, transform: flip ? "scaleY(-1)" : "none" }}>
      <svg viewBox={`0 0 1440 ${h}`} xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none" style={{ display: "block", width: "100%", height: h }}>
        <path
          d={tall
            ? "M0,64 L0,36 Q36,8 72,36 Q108,64 144,36 Q180,8 216,36 Q252,64 288,30 Q324,4 360,30 Q396,56 432,30 Q468,4 504,36 Q540,64 576,30 Q612,4 648,30 Q684,56 720,36 Q756,8 792,36 Q828,64 864,30 Q900,4 936,30 Q972,56 1008,36 Q1044,8 1080,36 Q1116,64 1152,36 Q1188,8 1224,36 Q1260,64 1296,36 Q1332,8 1368,36 Q1404,64 1440,36 L1440,64 Z"
            : "M0,48 L0,28 Q36,8 72,28 Q108,48 144,28 Q180,8 216,28 Q252,48 288,24 Q324,4 360,24 Q396,44 432,24 Q468,4 504,28 Q540,48 576,24 Q612,4 648,24 Q684,44 720,28 Q756,8 792,28 Q828,48 864,24 Q900,4 936,24 Q972,44 1008,28 Q1044,8 1080,28 Q1116,48 1152,28 Q1188,8 1224,28 Q1260,48 1296,28 Q1332,8 1368,28 Q1404,48 1440,28 L1440,48 Z"
          }
          fill={fill}
        />
      </svg>
    </div>
  );
}

/* ── scrolling marquee strip ────────────────────────────────────── */
const MARQUEE_ITEMS = [
  { sprite: "owl",       text: "AI Advisor ภาษาไทย" },
  { sprite: "nav-chart", text: "Real-time Prices" },
  { sprite: "coin",      text: "ติดตามทองคำ" },
  { sprite: "nav-search",text: "Stock Scanner" },
  { sprite: "moneybag",  text: "Valuation & DCF" },
  { sprite: "nav-target",text: "Goal Tracking" },
  { sprite: "star",      text: "Windows & Mac" },
  { sprite: "crystal",   text: "AI Memory" },
  { sprite: "nav-news",  text: "Market News" },
  { sprite: "sparkle",   text: "จ่ายครั้งเดียว" },
];

function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]; // duplicate for seamless loop
  return (
    <div className="marquee-track">
      <div className="marquee-inner">
        {items.map((item, i) => (
          <div key={i} className="marquee-item">
            <img src={px(item.sprite)} width={20} height={20} alt=""
              style={{ imageRendering: "pixelated" }} />
            {item.text}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── real screenshot showcase ───────────────────────────────────── */
const SCREEN_TABS = [
  { id: "overview",  label: "Overview",   thai: "ภาพรวมพอร์ต",      sprite: "nav-chart",    color: "#ff9d6c", dark: "#e07c4a", bg: "rgba(255,157,108,0.12)" },
  { id: "stocks",    label: "Stocks",     thai: "จัดการหุ้น",        sprite: "moneybag",     color: "#60a5fa", dark: "#3b82f6", bg: "rgba(96,165,250,0.12)"  },
  { id: "advisor",   label: "AI Advisor", thai: "AI ภาษาไทย",        sprite: "owl",          color: "#a78bfa", dark: "#7c5dc8", bg: "rgba(167,139,250,0.12)" },
  { id: "scanner",   label: "Scanner",    thai: "สแกนหุ้น",          sprite: "nav-search",   color: "#34d399", dark: "#059669", bg: "rgba(52,211,153,0.12)"  },
  { id: "news",      label: "News",       thai: "ข่าวตลาด",          sprite: "nav-news",     color: "#fb923c", dark: "#ea580c", bg: "rgba(251,146,60,0.12)"  },
  { id: "calendar",  label: "Calendar",   thai: "Earnings Calendar",  sprite: "nav-calendar", color: "#f472b6", dark: "#db2777", bg: "rgba(244,114,182,0.12)" },
];

function MockScreen() {
  const [tab, setTab] = useState("overview");
  const activeTab = SCREEN_TABS.find(t => t.id === tab);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* ── tab card grid ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 8,
      }}>
        {SCREEN_TABS.map(t => {
          const isActive = tab === t.id;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              gap: 6, padding: "12px 8px",
              borderRadius: 14, cursor: "pointer",
              border: isActive ? `2.5px solid ${t.color}` : "2.5px solid var(--border)",
              background: isActive ? t.bg : "var(--surface)",
              boxShadow: isActive
                ? `0 4px 0 ${t.dark}55, 0 8px 20px ${t.color}25`
                : "0 3px 0 var(--border)",
              transform: isActive ? "translateY(-2px)" : "none",
              transition: "all 0.18s",
              position: "relative", overflow: "hidden",
            }}>
              {/* active glow ring behind icon */}
              {isActive && (
                <div style={{
                  position: "absolute", top: 8, left: "50%",
                  transform: "translateX(-50%)",
                  width: 40, height: 40, borderRadius: "50%",
                  background: `${t.color}20`,
                  filter: "blur(8px)",
                  pointerEvents: "none",
                }} />
              )}

              {/* icon */}
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: isActive ? `${t.color}22` : "var(--surface-2)",
                border: isActive ? `1.5px solid ${t.color}55` : "1.5px solid var(--border)",
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative", zIndex: 1,
                transition: "all 0.18s",
              }}>
                <img src={px(t.sprite)} width={20} height={20} alt=""
                  style={{
                    imageRendering: "pixelated",
                    animation: isActive ? "bob 2.5s ease-in-out infinite" : "none",
                    filter: isActive ? `drop-shadow(0 0 4px ${t.color}90)` : "none",
                  }} />
              </div>

              {/* labels */}
              <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
                <div style={{
                  fontFamily: "'Baloo 2', sans-serif", fontWeight: 800,
                  fontSize: 11, lineHeight: 1.2,
                  color: isActive ? t.dark : "var(--text)",
                }}>{t.label}</div>
                <div style={{
                  fontSize: 9.5, color: isActive ? t.color : "var(--muted)",
                  fontWeight: 600, marginTop: 1, lineHeight: 1.2,
                }}>{t.thai}</div>
              </div>

              {/* active indicator dot */}
              {isActive && (
                <div style={{
                  position: "absolute", bottom: 6, left: "50%",
                  transform: "translateX(-50%)",
                  width: 6, height: 6, borderRadius: "50%",
                  background: t.color,
                  boxShadow: `0 0 6px ${t.color}`,
                }} />
              )}
            </button>
          );
        })}
      </div>

      {/* ── screenshot frame ── */}
      <div style={{
        borderRadius: 16, overflow: "hidden",
        border: `3px solid ${activeTab?.color}55`,
        boxShadow: `0 8px 0 ${activeTab?.dark}33, 0 20px 48px rgba(0,0,0,0.12)`,
        background: "#f0ebe2",
        transition: "border-color 0.3s, box-shadow 0.3s",
      }}>
        {/* browser bar */}
        <div style={{
          background: "#e8e0d4", padding: "8px 14px",
          display: "flex", alignItems: "center", gap: 6,
          borderBottom: "1.5px solid var(--border)",
        }}>
          {["#ef4444","#f59e0b","#22c55e"].map(c => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
          ))}
          <div style={{
            marginLeft: 10, flex: 1, background: "#fff8f0",
            border: "1px solid var(--border)", borderRadius: 6,
            padding: "3px 10px", fontSize: 10, color: "var(--muted)",
            display: "flex", alignItems: "center", gap: 6,
          }}>
            <img src={px("logo-piggy.svg")} width={12} height={12} alt=""
              style={{ imageRendering: "pixelated" }} />
            <span>PiggyBank — </span>
            <span style={{ color: activeTab?.color, fontWeight: 700 }}>{activeTab?.thai}</span>
          </div>
          {/* active tab chip in bar */}
          <div style={{
            display: "flex", alignItems: "center", gap: 4,
            background: `${activeTab?.color}20`,
            border: `1px solid ${activeTab?.color}50`,
            borderRadius: 6, padding: "2px 8px",
            fontSize: 9, fontWeight: 800,
            color: activeTab?.dark, fontFamily: "'Baloo 2', sans-serif",
          }}>
            <img src={px(activeTab?.sprite)} width={10} height={10} alt=""
              style={{ imageRendering: "pixelated" }} />
            {activeTab?.label}
          </div>
        </div>

        {/* all screenshots pre-rendered; CSS hides inactive ones */}
        <div style={{ position: "relative" }}>
          {SCREEN_TABS.map(t => (
            <img
              key={t.id}
              src={ss(t.id)}
              alt={`PiggyBank ${t.label}`}
              style={{
                width: "100%", display: "block",
                imageRendering: "auto",
                position: t.id === SCREEN_TABS[0].id ? "relative" : "absolute",
                top: 0, left: 0,
                opacity: tab === t.id ? 1 : 0,
                transition: "opacity 0.2s ease",
                pointerEvents: tab === t.id ? "auto" : "none",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── FAQ item (dark night version) ─────────────────────────────── */
function DarkFaqItem({ q, a, last }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={last ? "" : "faq-dark-border"} style={{ padding: "22px 0" }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", background: "none", border: "none", cursor: "pointer",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        gap: 16, textAlign: "left", padding: 0,
      }}>
        <span style={{ fontSize: 15, fontWeight: 700, color: "#f5e0c8",
          fontFamily: "'Baloo 2', sans-serif", lineHeight: 1.4 }}>{q}</span>
        <span style={{
          width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
          background: open ? "var(--primary)" : "rgba(255,157,108,0.2)",
          border: "1.5px solid var(--primary)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, color: open ? "white" : "var(--primary)",
          transition: "all 0.2s",
          transform: open ? "rotate(45deg)" : "none",
        }}>+</span>
      </button>
      {open && (
        <p style={{ marginTop: 12, fontSize: 14, color: "#c8a080", lineHeight: 1.85,
          paddingLeft: 0, animation: "fade-up 0.2s ease both" }}>{a}</p>
      )}
    </div>
  );
}

/* ── data ───────────────────────────────────────────────────────── */
const FEATURES = [
  { sprite: "owl",       color: "purple", title: "AI Analysis ภาษาไทย",
    desc: "ถามเรื่องพอร์ต ถามเรื่องหุ้น AI วิเคราะห์จากข้อมูลจริงของคุณแล้วตอบเป็นภาษาไทย ไม่ใช่คำแนะนำทั่วไป" },
  { sprite: "nav-chart", color: "blue",   title: "Live Portfolio",
    desc: "ราคาหุ้นอัปเดตสม่ำเสมออัตโนมัติ กำไร/ขาดทุน net worth เปรียบเทียบกับ S&P 500 chart history ครบในหน้าเดียว" },
  { sprite: "coin",      color: "gold",   title: "ติดตามทองคำ",
    desc: "ใส่ทองในชื่อ MTS-GOLD หรือ YLG-GOLD ดูภาพรวมพอร์ตได้ในที่เดียว ราคาอ้างอิงจาก XAU/USD spot ซึ่งอาจต่างจากราคาที่โบรกเกอร์ของคุณแสดง เหมาะสำหรับติดตามภาพรวม ไม่ใช่ราคาซื้อขายจริง" },
  { sprite: "nav-search",color: "green",  title: "Stock Scanner",
    desc: "สแกนด้วย RSI, MACD, Momentum Score คัดกรองหุ้นน่าสนใจจากหลายร้อยตัวในไม่กี่วินาที" },
  { sprite: "moneybag",  color: "red",    title: "Valuation & DCF",
    desc: "วิเคราะห์มูลค่าหุ้นด้วย DCF, P/E relative valuation, Wall St. price targets ครบจบ" },
  { sprite: "nav-target",color: "teal",   title: "เป้าหมายการลงทุน",
    desc: "ตั้งเป้าหมาย เชื่อมพอร์ตจริงและบัญชีเงินสด ติดตามความคืบหน้าแบบ live" },
  { sprite: "nav-news",  color: "orange", title: "ข่าวตลาด + AI Summary",
    desc: "ข่าว Finnhub & RSS สดอัปเดตตลอด AI สรุปเป็นภาษาไทย อ่านน้อย รู้เยอะ" },
  { sprite: "nav-calendar", color: "pink", title: "Earnings Calendar",
    desc: "ตารางประกาศผลประกอบการ EPS จริง vs คาดการณ์ วางแผนก่อน earnings ได้เลย" },
];

// Testimonials removed — app is new, no real customer reviews yet.
// Add real reviews here once buyers provide them.
const TESTIMONIALS = [];

const FAQS = [
  { q: "รองรับ Windows และ Mac ไหม?",     a: "รองรับทั้ง Windows 10/11 และ macOS 11+ ทั้ง Intel และ Apple Silicon ครับ" },
  { q: "จ่ายครั้งเดียวแล้วได้อะไรบ้าง?", a: "ได้ทุกฟีเจอร์ทั้งหมดในเวอร์ชันที่ซื้อ ใช้ได้บน 1 เครื่อง ไม่มีค่ารายเดือน ไม่มีหมดอายุ อัปเดต bug fix จะให้ฟรี สำหรับ feature update ใหม่ในอนาคตขึ้นอยู่กับนโยบายในขณะนั้น" },
  { q: "ต้องการ API key ไหม?",            a: "ฟีเจอร์ AI ต้องใช้ API key ของตัวเอง (Anthropic, OpenAI หรือ Gemini) ซึ่งผู้ให้บริการบางรายมีโควต้าฟรี ตั้งค่าได้ง่ายในหน้า Profile ฟีเจอร์อื่นทั้งหมด (ราคาสด, Scanner, Valuation, Goals) ใช้ได้โดยไม่ต้องมี API key" },
  { q: "ข้อมูลพอร์ตเก็บไว้ที่ไหน?",      a: "เก็บในเครื่องคุณ 100% ไม่มีการส่งข้อมูลพอร์ตขึ้น server ข้อมูลการเงินของคุณเป็นของคุณเท่านั้น" },
  { q: "รองรับหุ้นอะไรบ้าง?",            a: "หุ้นสหรัฐ (NYSE, NASDAQ), ETF, ทองคำ รองรับ MTS Gold, YLG Gold และทองรูปแบบอื่นๆ ในชื่อ XXX-GOLD" },
  { q: "ถ้ามีปัญหาหลังซื้อทำอย่างไร?",   a: "ติดต่อ Facebook Page โดยตรงครับ ตอบภายใน 24 ชั่วโมง ยินดีช่วยเสมอ" },
];

/* ══════════════════════════════════════════════════════════════════ */
export default function Home() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <>
      {/* ── Navbar ─────────────────────────────────────────────── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(255,246,233,0.96)",
        backdropFilter: "blur(16px)",
        borderBottom: "2px solid var(--border)",
        boxShadow: "0 2px 20px rgba(0,0,0,0.06)",
        padding: "10px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
      }}>
        {/* logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", flexShrink: 0 }}>
          <img src={px("logo-piggy.svg")} width={32} height={32} alt="PiggyBank"
            style={{ imageRendering: "pixelated", animation: "bob 3s ease-in-out infinite" }} />
          <span style={{ fontFamily: "'Baloo 2', sans-serif", fontWeight: 900,
            fontSize: 19, color: "var(--text)" }}>PiggyBank</span>
          <span style={{ fontSize: 10, fontWeight: 800, background: "var(--primary-s)",
            color: "var(--primary-d)", padding: "2px 7px", borderRadius: 999,
            border: "1px solid var(--primary)", fontFamily: "'Baloo 2', sans-serif" }}>BETA</span>
        </Link>

        {/* desktop links */}
        <div className="nav-links-desktop" style={{ display: "flex", alignItems: "center", gap: 20, flex: 1, justifyContent: "center" }}>
          <a href="#features"   className="nav-link">ฟีเจอร์</a>
          <a href="#howitworks" className="nav-link">วิธีใช้</a>
          <a href="#pricing"    className="nav-link">ราคา</a>
          <a href="#legal"      className="nav-link">กฎหมาย</a>
          <a href="#faq"        className="nav-link">FAQ</a>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <a href="#pricing" className="btn-primary nav-cta-desktop" style={{ padding: "9px 20px", fontSize: 14 }}>
            <img src={px("piggy.svg")} width={15} height={15} alt=""
              style={{ imageRendering: "pixelated" }} />
            ฿990
          </a>
          {/* hamburger */}
          <button className="nav-hamburger" onClick={() => setNavOpen(o => !o)}
            aria-label="เมนู">
            {navOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      <div className={`mobile-menu${navOpen ? " open" : ""}`}>
        {[
          { href: "#features",   label: "🌿 ฟีเจอร์" },
          { href: "#howitworks", label: "📖 วิธีใช้" },
          { href: "#pricing",    label: "💰 ราคา ฿990" },
          { href: "#legal",      label: "📄 ข้อมูลกฎหมาย" },
          { href: "#faq",        label: "❓ FAQ" },
        ].map(({ href, label }) => (
          <a key={href} href={href} className="mobile-menu-link"
            onClick={() => setNavOpen(false)}>{label}</a>
        ))}
        <div className="mobile-menu-divider" />
        <a href="#pricing" className="btn-primary"
          onClick={() => setNavOpen(false)}
          style={{ justifyContent: "center", fontSize: 16, marginTop: 4 }}>
          <img src={px("piggy.svg")} width={18} height={18} alt=""
            style={{ imageRendering: "pixelated" }} />
          ซื้อเลย ฿990
        </a>
      </div>

      {/* ═══ HERO ══════════════════════════════════════════════════ */}
      <section style={{
        position: "relative", overflow: "hidden",
        background: "linear-gradient(160deg, #fff6e9 40%, #fef9ee 70%, #fef3c7 100%)",
        padding: "80px 24px 0",
      }}>
        {/* large cloud shadows */}
        <D name="cloud" size={110} top="6%"  left="2%"  anim="float 8s ease-in-out infinite"       opacity={0.65} />
        <D name="cloud" size={80}  top="14%" right="4%" anim="float 10s ease-in-out infinite reverse" opacity={0.45} />
        <D name="cloud" size={60}  top="28%" left="38%" anim="float 12s ease-in-out infinite 2s"   opacity={0.35} />

        {/* sparkles */}
        <D name="sparkle" size={24} top="18%" left="16%" anim="twinkle 2s infinite" />
        <D name="sparkle" size={18} top="32%" right="20%" anim="twinkle 2.6s infinite 0.4s" />
        <D name="sparkle" size={20} top="10%" left="52%" anim="twinkle 1.9s infinite 1.1s" />
        <D name="sparkle" size={14} top="42%" left="8%"  anim="twinkle 2.3s infinite 0.8s" opacity={0.7} />

        {/* stars */}
        <D name="star" size={22} top="12%" left="44%" anim="twinkle 2.4s infinite 1.5s" />
        <D name="star" size={16} top="24%" right="30%" anim="twinkle 1.7s infinite 0.2s" />

        {/* coins floating */}
        <D name="coin" size={34} top="12%" right="16%" anim="spin-bob 3.2s ease-in-out infinite" />
        <D name="coin" size={24} top="30%" right="8%"  anim="spin-bob 4s ease-in-out infinite 0.8s" opacity={0.7} />

        {/* crystal left */}
        <D name="crystal" size={44} bottom="16%" left="1.5%"
          anim="bob 3.5s ease-in-out infinite"
          filter="drop-shadow(0 0 10px rgba(96,165,250,0.6))" />

        {/* sun top right */}
        <D name="sun" size={52} top="5%" right="8%"
          anim="spin-slow 20s linear infinite"
          filter="drop-shadow(0 0 12px rgba(251,191,36,0.6))" opacity={0.8} />

        {/* ground elements */}
        <D name="mushroom" size={42} bottom="9%" right="2%" anim="bob 2.8s ease-in-out infinite 0.4s" />
        <D name="flower"   size={30} bottom="5%" left="11%" anim="sway 3s ease-in-out infinite" />
        <D name="flower"   size={24} bottom="5%" left="18%" anim="sway 3.5s ease-in-out infinite 0.6s" />
        <D name="flower"   size={20} bottom="5%" left="24%" anim="sway 4s ease-in-out infinite 1s" />
        <D name="grass"    size={52} bottom="2%" right="10%" opacity={0.7} />
        <D name="grass"    size={40} bottom="2%" right="16%" opacity={0.5} />
        <D name="pumpkin"  size={32} bottom="7%" right="8%"  anim="bob 4s ease-in-out infinite 1s" />
        <D name="acorn"    size={26} bottom="8%" left="6%"   anim="bob 3s ease-in-out infinite" />
        <D name="well"     size={48} bottom="6%" right="20%" opacity={0.55} />
        <D name="fence"    size={44} bottom="3%" left="30%"  opacity={0.5} />
        <D name="fence"    size={44} bottom="3%" left="40%"  opacity={0.45} />

        {/* hero content */}
        <div className="hero-grid section" style={{ paddingTop: 0, paddingBottom: 96, position: "relative", zIndex: 1 }}>
          {/* Left: copy */}
          <div>
            <div className="badge" style={{ marginBottom: 20 }}>
              <img src={px("sparkle.svg")} width={13} height={13} alt=""
                style={{ imageRendering: "pixelated" }} />
              จ่ายครั้งเดียว · ใช้ได้ตลอด
            </div>

            <h1 style={{ fontSize: "clamp(32px,5.5vw,58px)", fontWeight: 900,
              lineHeight: 1.12, marginBottom: 22 }}>
              วิเคราะห์พอร์ตหุ้น<br />
              <span className="gradient-text">ด้วย AI ภาษาไทย</span>
            </h1>

            <p style={{ fontSize: 17, color: "var(--muted)", lineHeight: 1.9,
              marginBottom: 36, maxWidth: 460 }}>
              ติดตามหุ้น ทองคำ และสินทรัพย์ทั้งหมดในที่เดียว
              AI วิเคราะห์พอร์ตจริงของคุณ ตอบเป็นภาษาไทย
              ไม่ต้องเปิดหลายแท็บ ไม่ต้องจ่ายรายเดือน
            </p>

            <div className="hero-btns">
              <a href="#pricing" className="btn-primary" style={{ fontSize: 17 }}>
                <img src={px("piggy.svg")} width={20} height={20} alt=""
                  style={{ imageRendering: "pixelated" }} />
                ซื้อเลย ฿990
              </a>
              <a href="#features" className="btn-outline">ดูฟีเจอร์ทั้งหมด →</a>
            </div>

            {/* trust pills */}
            <div className="trust-pills">
              {[
                { ico: "star",    t: "Windows & Mac" },
                { ico: "heart",   t: "ภาษาไทย 100%" },
                { ico: "sparkle", t: "ไม่มีรายเดือน" },
              ].map(({ ico, t }) => (
                <div key={t} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  background: "rgba(255,157,108,0.1)", border: "1.5px solid var(--border)",
                  borderRadius: 999, padding: "5px 12px",
                  fontSize: 12, fontWeight: 700, color: "var(--muted)",
                }}>
                  <img src={px(ico)} width={14} height={14} alt=""
                    style={{ imageRendering: "pixelated" }} />
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* Right: real screenshots */}
          <div style={{ position: "relative" }}>
            <MockScreen />
          </div>
        </div>

        <GrassDivider fill="#f0f7e6" tall />
      </section>

      {/* ═══ STATS STRIP ═══════════════════════════════════════════ */}
      <div style={{ background: "#f0f7e6", borderBottom: "2px solid #c8dba0" }}>
        <div className="stats-strip-inner">
          {[
            { sprite: "nav-chart", n: "Live Price", label: "ราคาสดอัปเดตสม่ำเสมอ", color: "#60a5fa" },
            { sprite: "owl",       n: "AI Thai",   label: "ตอบภาษาไทย",       color: "#a78bfa" },
            { sprite: "coin",      n: "฿990",      label: "จ่ายครั้งเดียว",    color: "#fbbf24" },
            { sprite: "moneybag",  n: "10+ Tab",   label: "ฟีเจอร์ครบครัน",   color: "#5cb85c" },
            { sprite: "star",      n: "Win+Mac",   label: "รองรับทุก platform", color: "#f87171" },
          ].map(({ sprite, n, label, color }) => (
            <div key={label} className="stat-sign">
              <img src={px(sprite)} width={30} height={30} alt=""
                style={{ imageRendering: "pixelated", filter: `drop-shadow(0 0 4px ${color}40)` }} />
              <div>
                <div style={{ fontSize: 17, fontWeight: 900,
                  fontFamily: "'Baloo 2',sans-serif", color: "var(--text)" }}>{n}</div>
                <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ MARQUEE ═══════════════════════════════════════════════ */}
      <Marquee />

      {/* ═══ FEATURES ══════════════════════════════════════════════ */}
      <section id="features" style={{ position: "relative", overflow: "hidden",
        background: "linear-gradient(180deg, #f0f7e6 0%, #e8f5d8 100%)", paddingBottom: 0 }}>

        <D name="tree"    size={76} top={16} left={14}  anim="sway-tree 5s ease-in-out infinite" opacity={0.65} />
        <D name="tree"    size={58} top={24} right={18} anim="sway-tree 6s ease-in-out infinite 1s" opacity={0.5} />
        <D name="bee"     size={30} top="28%" left="6%" anim="float 5s ease-in-out infinite" />
        <D name="bee"     size={24} top="40%" right="5%" anim="float 7s ease-in-out infinite 2s" opacity={0.7} />
        <D name="sparkle" size={18} top="15%" right="12%" anim="twinkle 2s infinite" />
        <D name="sparkle" size={14} top="55%" left="4%"   anim="twinkle 2.4s infinite 1s" />
        <D name="basket"  size={40} bottom="6%" left="3%"  anim="bob 4s ease-in-out infinite" opacity={0.6} />
        <D name="carrot"  size={30} bottom="7%" right="3%" anim="bob 3s ease-in-out infinite 0.5s" opacity={0.6} />
        <D name="wateringcan" size={36} bottom="5%" right="10%" anim="sway 5s ease-in-out infinite" opacity={0.55} />

        <div className="section" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="badge" style={{ marginBottom: 16 }}>
              <img src={px("nav-chart.svg")} width={13} height={13} alt=""
                style={{ imageRendering: "pixelated" }} />
              Features
            </div>
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 900, marginBottom: 14 }}>
              ทุกอย่างที่{" "}
              <span className="gradient-text">นักลงทุนต้องการ</span>
            </h2>
            <p style={{ fontSize: 16, color: "var(--muted)", maxWidth: 500, margin: "0 auto" }}>
              ครบจบในแอปเดียว ไม่ต้องเปิดหลายแท็บ ไม่ต้องใช้หลายเครื่องมือ
            </p>
          </div>

          <div className="feature-grid">
            {FEATURES.map(({ sprite, color, title, desc }) => (
              <div key={title} className={`card fc-${color}`}
                style={{ display: "flex", flexDirection: "column", gap: 10, cursor: "default" }}>
                <div className={`fc-icon fc-icon-${color}`}>
                  <img src={px(sprite)} width={28} height={28} alt=""
                    style={{ imageRendering: "pixelated", animation: "bob 3s ease-in-out infinite" }} />
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 800,
                  fontFamily: "'Baloo 2',sans-serif", lineHeight: 1.3 }}>{title}</h3>
                <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.8 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
        <GrassDivider fill="#f5e6c8" />
      </section>

      {/* ═══ HOW IT WORKS ══════════════════════════════════════════ */}
      <section id="howitworks" style={{ position: "relative", overflow: "hidden",
        background: "linear-gradient(180deg, #f5e6c8 0%, #eedbb0 100%)", paddingBottom: 0 }}>

        <D name="chest"    size={56} bottom="8%"  left="2%"  anim="bob 3.5s ease-in-out infinite"
          filter="drop-shadow(0 0 10px rgba(255,200,80,0.6))" />
        <D name="campfire" size={48} bottom="6%"  right="3%" anim="pulse-glow 2s infinite" />
        <D name="sheep"    size={44} top="22%" right="6%"    anim="march 1.2s alternate infinite" />
        <D name="chicken"  size={34} top="30%" left="5%"     anim="march-l 1.4s alternate infinite" />
        <D name="wheat"    size={38} bottom="5%" left="20%"  anim="sway 2.5s ease-in-out infinite" />
        <D name="wheat"    size={32} bottom="5%" left="26%"  anim="sway 3s ease-in-out infinite 0.4s" />
        <D name="wheat"    size={28} bottom="5%" left="32%"  anim="sway 2.8s ease-in-out infinite 0.8s" />
        <D name="flower"   size={26} bottom="4%" right="20%" anim="sway 3.5s ease-in-out infinite" opacity={0.7} />
        <D name="sparkle"  size={16} top="15%" left="12%"    anim="twinkle 2.1s infinite" />
        <D name="star"     size={18} top="20%" right="14%"   anim="twinkle 1.8s infinite 0.5s" />

        <div className="section" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="badge" style={{ marginBottom: 16,
              background: "rgba(200,169,110,0.2)", borderColor: "#c8a96e", color: "#7a5a2a" }}>
              <img src={px("well.svg")} width={13} height={13} alt=""
                style={{ imageRendering: "pixelated" }} />
              How it works
            </div>
            <h2 style={{ fontSize: "clamp(26px,4vw,42px)", fontWeight: 900 }}>
              เริ่มใช้งานใน{" "}
              <span style={{ color: "var(--primary)" }}>3 ขั้นตอน</span>
            </h2>
          </div>

          <div className="steps-grid">
            {[
              { n: "1", sprite: "coin",  color: "#fbbf24", title: "ซื้อและดาวน์โหลด",
                desc: "ชำระผ่าน PromptPay รับลิงก์ดาวน์โหลดไฟล์ .exe หรือ .dmg ทันทีหลังชำระ" },
              { n: "2", sprite: "house", color: "#60a5fa", title: "ติดตั้งและเพิ่มพอร์ต",
                desc: "ติดตั้งบนเครื่องตัวเอง เพิ่มหุ้นและทองที่ถือ ราคาดึงมาอัตโนมัติ" },
              { n: "3", sprite: "owl",   color: "#a78bfa", title: "ถาม AI ได้เลย",
                desc: "AI วิเคราะห์พอร์ตจริงของคุณ ตอบเป็นภาษาไทย พร้อมใช้งานทันที" },
            ].map(({ n, sprite, color, title, desc }, idx) => (
              <div key={n} className="card-dirt"
                style={{ display: "flex", flexDirection: "column", gap: 14,
                  alignItems: "center", textAlign: "center",
                  borderTop: `4px solid ${color}` }}>
                <div style={{
                  width: 56, height: 56, borderRadius: "50%",
                  background: `${color}20`, border: `3px solid ${color}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: `0 4px 0 ${color}60`,
                }}>
                  <img src={px(sprite)} width={30} height={30} alt=""
                    style={{ imageRendering: "pixelated", animation: "bob 3s ease-in-out infinite" }} />
                </div>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: color, color: "white",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Baloo 2',sans-serif", fontWeight: 900, fontSize: 14,
                  boxShadow: `0 3px 0 ${color}99`,
                }}>{n}</div>
                <h3 style={{ fontWeight: 800, fontSize: 16,
                  fontFamily: "'Baloo 2',sans-serif" }}>{title}</h3>
                <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.8 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
        <GrassDivider fill="#fff6e9" />
      </section>

      {/* ═══ EARLY ACCESS INVITE (replaces fake testimonials) ══════ */}
      <section style={{ position: "relative", overflow: "hidden",
        background: "var(--bg)", paddingBottom: 0 }}>

        <D name="sparkle" size={20} top="10%" left="8%"   anim="twinkle 2s infinite" />
        <D name="sparkle" size={16} top="20%" right="10%" anim="twinkle 2.4s infinite 0.6s" />
        <D name="star"    size={18} top="30%" left="20%"  anim="twinkle 1.9s infinite 1.2s" />
        <D name="moogle"  size={50} bottom="8%" left="3%" anim="bob 3s ease-in-out infinite" />

        <D name="sparkle" size={22} top="12%" left="6%"   anim="twinkle 2s infinite" />
        <D name="sparkle" size={16} top="25%" right="8%"  anim="twinkle 2.4s infinite 0.6s" />
        <D name="star"    size={20} top="18%" left="22%"  anim="twinkle 1.9s infinite 1.2s" />
        <D name="crystal" size={40} top="15%" right="4%"
          anim="bob 3.5s ease-in-out infinite"
          filter="drop-shadow(0 0 8px rgba(96,165,250,0.5))" />
        <D name="moogle"  size={52} bottom="8%" left="3%" anim="bob 3s ease-in-out infinite" />
        <D name="coin"    size={28} bottom="20%" right="6%" anim="spin-bob 3.2s infinite" />

        <div className="section" style={{ position: "relative", zIndex: 1 }}>
          <div className="early-access-card">
            {/* floating piggy above card */}
            <div style={{ marginBottom: 20 }}>
              <img src={px("piggy.svg")} width={72} height={72} alt=""
                style={{ imageRendering: "pixelated", animation: "bob 2.5s ease-in-out infinite" }} />
            </div>
            <div className="badge" style={{ marginBottom: 18, display: "inline-flex" }}>
              <img src={px("star.svg")} width={13} height={13} alt=""
                style={{ imageRendering: "pixelated" }} />
              Early Access — เป็นคนแรก
            </div>
            <h2 style={{ fontSize: "clamp(22px,3.5vw,34px)", fontWeight: 900, marginBottom: 16 }}>
              ยังไม่มีรีวิวจากผู้ใช้จริง<br />
              <span className="gradient-text">คุณจะเป็นคนแรก</span>
            </h2>
            <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.85, marginBottom: 32,
              maxWidth: 420, margin: "0 auto 32px" }}>
              แอปอยู่ในช่วง Early Access ซื้อตอนนี้ในราคาพิเศษ
              และช่วย feedback เพื่อพัฒนาแอปให้ดีขึ้นด้วยกัน
            </p>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
              <a href="#pricing" className="btn-primary" style={{ fontSize: 16 }}>
                <img src={px("piggy.svg")} width={18} height={18} alt=""
                  style={{ imageRendering: "pixelated" }} />
                ซื้อในราคา Early Access — ฿990
              </a>
              <p style={{ fontSize: 12, color: "var(--muted)", margin: 0 }}>
                มีคำถามก่อนซื้อ? ทัก Facebook ได้เลย · ตอบใน 24h
              </p>
            </div>
          </div>
        </div>
        <GrassDivider fill="#fff6e9" flip />
      </section>

      {/* ═══ PRIVACY & LEGAL ══════════════════════════════════════ */}
      <section id="legal" style={{ position: "relative", overflow: "hidden",
        background: "linear-gradient(180deg, #f5e6c8 0%, #eedbb0 100%)", paddingBottom: 0 }}>

        <div className="section" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div className="badge" style={{ marginBottom: 16,
              background: "rgba(200,169,110,0.2)", borderColor: "#c8a96e", color: "#7a5a2a" }}>
              <img src={px("heart.svg")} width={13} height={13} alt=""
                style={{ imageRendering: "pixelated" }} />
              Privacy & Legal
            </div>
            <h2 style={{ fontSize: "clamp(26px,4vw,40px)", fontWeight: 900 }}>
              ข้อมูลของคุณ{" "}
              <span style={{ color: "var(--primary)" }}>เป็นของคุณ</span>
            </h2>
            <p style={{ fontSize: 15, color: "var(--muted)", maxWidth: 520, margin: "12px auto 0" }}>
              ออกแบบมาให้ Privacy-first ตั้งแต่ต้น ไม่มี cloud ไม่มีบัญชี ไม่มีการส่งข้อมูล
            </p>
          </div>

          <div className="legal-grid">
            {[
              { icon: "🔒", accent: "#60a5fa", title: "ข้อมูลเก็บในเครื่องคุณ 100%",
                desc: "พอร์ต รายการซื้อขาย เป้าหมาย — ทุกอย่างเก็บใน SQLite บนเครื่องของคุณ ไม่มีการส่งขึ้น server ใดๆ ผู้พัฒนาไม่สามารถเข้าถึงข้อมูลของคุณได้เลย" },
              { icon: "⚠️", accent: "#f59e0b", title: "ไม่ใช่คำแนะนำทางการเงิน",
                desc: "PiggyBank เป็นเครื่องมือติดตามพอร์ตเพื่อการศึกษา ไม่ใช่ที่ปรึกษาทางการเงิน การตัดสินใจลงทุนใดๆ เป็นความรับผิดชอบของผู้ใช้แต่เพียงผู้เดียว" },
              { icon: "📊", accent: "#a78bfa", title: "ข้อมูลตลาดจากบุคคลที่สาม",
                desc: "ราคาหุ้นและทองมาจาก Yahoo Finance, Finnhub, Swissquote อาจล่าช้าหรือต่างจากโบรกเกอร์ กรุณาตรวจสอบกับโบรกเกอร์ก่อนตัดสินใจซื้อขายเสมอ" },
              { icon: "📄", accent: "#5cb85c", title: "EULA & Terms",
                desc: "การใช้งานซอฟต์แวร์ถือว่ายอมรับ EULA ซึ่งจะแสดงเมื่อเปิดแอปครั้งแรก ใช้งานได้บน 1 เครื่อง ห้ามนำไปขายต่อหรือแจกจ่าย อยู่ภายใต้กฎหมายไทย" },
            ].map(({ icon, accent, title, desc }) => (
              <div key={title} className="legal-card" style={{ borderTop: `4px solid ${accent}` }}>
                <div style={{ fontSize: 32 }}>{icon}</div>
                <h3 style={{ fontSize: 14, fontWeight: 800,
                  fontFamily: "'Baloo 2',sans-serif" }}>{title}</h3>
                <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.75, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>

          <div className="disclaimer-box">
            <strong>⚠️ ข้อจำกัดความรับผิด:</strong>{" "}
            ราคาหุ้นและทองที่แสดงมาจากบริการบุคคลที่สามและอาจมีความล่าช้าหรือผิดพลาด
            ซอฟต์แวร์นี้ไม่ใช่คำแนะนำในการลงทุน ผู้พัฒนาไม่รับผิดชอบต่อการสูญเสียทางการเงินใดๆ
            ที่เกิดจากการใช้ข้อมูลในแอปนี้
          </div>
        </div>
        <GrassDivider fill="#fff6e9" />
      </section>

      {/* ═══ PAYMENT GUIDE ════════════════════════════════════════ */}
      <section style={{ background: "var(--bg)", padding: "64px 24px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          {/* header */}
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div className="badge" style={{ marginBottom: 14 }}>
              <img src={px("coin.svg")} width={13} height={13} alt=""
                style={{ imageRendering: "pixelated" }} />
              วิธีชำระเงิน
            </div>
            <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 900 }}>
              ซื้อง่าย <span className="gradient-text">3 ขั้นตอน</span>
            </h2>
          </div>

          {/* timeline */}
          <div className="payment-timeline">
            {[
              { n: "1", emoji: "💳", color: "#fbbf24", title: "โอน PromptPay ฿990",
                desc: "สแกน QR หรือโอนเข้าเบอร์ ไม่ต้องสมัครบัญชี" },
              null, /* arrow */
              { n: "2", emoji: "📱", color: "#f87171", title: "ส่งสลิป + บอก OS",
                desc: "ทัก Facebook Page แนบสลิปพร้อมบอก Windows / Mac" },
              null, /* arrow */
              { n: "3", emoji: "💾", color: "#60a5fa", title: "รับไฟล์ภายใน 24h",
                desc: "ได้ลิงก์ .exe หรือ .dmg ติดตั้งบนเครื่องของคุณได้เลย" },
            ].map((item, i) =>
              item === null ? (
                <div key={i} className="payment-arrow">→</div>
              ) : (
                <div key={i} style={{
                  background: "var(--surface)",
                  border: `2px solid ${item.color}40`,
                  borderTop: `4px solid ${item.color}`,
                  borderRadius: 16,
                  padding: "24px 20px",
                  textAlign: "center",
                  boxShadow: `0 4px 0 ${item.color}30`,
                }}>
                  <div style={{ fontSize: 36, marginBottom: 10 }}>{item.emoji}</div>
                  <div style={{
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    width: 24, height: 24, borderRadius: "50%",
                    background: item.color, color: "white",
                    fontFamily: "'Baloo 2',sans-serif", fontWeight: 900, fontSize: 12,
                    marginBottom: 10, boxShadow: `0 2px 0 ${item.color}99`,
                  }}>{item.n}</div>
                  <h3 style={{ fontSize: 15, fontWeight: 800,
                    fontFamily: "'Baloo 2',sans-serif", marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              )
            )}
          </div>

          <div className="payment-note">
            💡 ลิขสิทธิ์ 1 เครื่อง · รวมอัปเดต bug fix · ไม่มีค่ารายเดือน · ไม่มีวันหมดอายุ
          </div>
        </div>
      </section>

      {/* ═══ PRICING ═══════════════════════════════════════════════ */}
      <section id="pricing" style={{ position: "relative", overflow: "hidden",
        background: "var(--bg)", paddingBottom: 0 }}>

        {/* decorations */}
        <D name="moogle"   size={64}  top={28}  left={28}  anim="bob 3s ease-in-out infinite" />
        <D name="crystal"  size={48}  top={24}  right={24}
          anim="bob 3.5s ease-in-out infinite 0.5s"
          filter="drop-shadow(0 0 10px rgba(96,165,250,0.6))" />
        <D name="ff-sword" size={42}  top="18%" left="10%"
          anim="sway 4s ease-in-out infinite"
          filter="drop-shadow(0 0 8px rgba(255,157,108,0.5))" opacity={0.7} />
        <D name="sparkle"  size={22}  top="20%" left="22%"  anim="twinkle 2s infinite" />
        <D name="sparkle"  size={18}  top="35%" right="16%" anim="twinkle 2.5s infinite 0.7s" />
        <D name="sparkle"  size={14}  top="50%" left="14%"  anim="twinkle 2.2s infinite 1.4s" opacity={0.7} />
        <D name="coin"     size={32}  bottom="16%" left="6%"  anim="spin-bob 3s infinite" />
        <D name="coin"     size={26}  bottom="22%" left="13%" anim="spin-bob 3.8s infinite 0.6s" />
        <D name="coin"     size={22}  bottom="18%" right="7%" anim="spin-bob 4.2s infinite 1.2s" />
        <D name="star"     size={20}  bottom="28%" right="14%" anim="twinkle 1.8s infinite 0.3s" />

        <div className="section" style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
          <div className="badge" style={{ marginBottom: 16 }}>
            <img src={px("moneybag.svg")} width={13} height={13} alt=""
              style={{ imageRendering: "pixelated" }} />
            Pricing
          </div>
          <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 900, marginBottom: 14 }}>
            ราคาเดียว <span className="gradient-text">ไม่มีซ่อน</span>
          </h2>
          <p style={{ fontSize: 16, color: "var(--muted)", marginBottom: 56 }}>
            ไม่มีค่ารายเดือน · ไม่มีหมดอายุ · จ่ายครั้งเดียวใช้ได้ตลอด
          </p>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="price-card">

              {/* ribbon */}
              <div style={{
                position: "absolute", top: -18, left: "50%", transform: "translateX(-50%)",
                background: "linear-gradient(135deg, var(--primary) 0%, #ff6b35 100%)",
                color: "white", fontFamily: "'Baloo 2',sans-serif",
                fontWeight: 800, fontSize: 13,
                padding: "7px 22px", borderRadius: 999,
                boxShadow: "0 4px 0 var(--primary-d), 0 6px 16px rgba(255,157,108,0.4)",
                whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 7,
              }}>
                <img src={px("star.svg")} width={14} height={14} alt=""
                  style={{ imageRendering: "pixelated" }} />
                🎉 Early Access
                <img src={px("star.svg")} width={14} height={14} alt=""
                  style={{ imageRendering: "pixelated" }} />
              </div>

              {/* ── Header: mascot + title inline ── */}
              <div style={{
                display: "flex", alignItems: "center", gap: 14,
                marginTop: 16, marginBottom: 20,
              }}>
                <img src={px("piggy.svg")} width={56} height={56} alt=""
                  style={{ imageRendering: "pixelated", animation: "bob 2.5s ease-in-out infinite", flexShrink: 0 }} />
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: 20, fontWeight: 900,
                    fontFamily: "'Baloo 2',sans-serif", color: "var(--text)", lineHeight: 1.1 }}>
                    PiggyBank
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600, marginTop: 3 }}>
                    Lifetime License · 1 เครื่อง · Windows & Mac
                  </div>
                </div>
              </div>

              {/* ── Price box ── */}
              <div style={{
                background: "linear-gradient(135deg, rgba(255,157,108,0.1) 0%, rgba(251,191,36,0.08) 100%)",
                border: "1.5px solid rgba(255,157,108,0.3)",
                borderRadius: 16, padding: "18px 20px",
                marginBottom: 24,
                display: "flex", alignItems: "center", justifyContent: "space-between",
                gap: 12,
              }}>
                <div>
                  <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600, marginBottom: 2 }}>
                    ราคา Early Access
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontSize: 48, fontWeight: 900,
                      fontFamily: "'Baloo 2',sans-serif", color: "var(--text)", lineHeight: 1 }}>฿990</span>
                    <span style={{ fontSize: 15, color: "var(--muted)", textDecoration: "line-through" }}>฿1,990</span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>
                    จ่ายครั้งเดียว · ไม่มีรายเดือน
                  </div>
                </div>
                {/* savings badge */}
                <div style={{
                  background: "linear-gradient(135deg, #5cb85c, #3d9e3d)",
                  color: "white", borderRadius: 12,
                  padding: "8px 14px", textAlign: "center", flexShrink: 0,
                  boxShadow: "0 3px 0 #2d7d2d",
                }}>
                  <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.85 }}>ประหยัด</div>
                  <div style={{ fontSize: 20, fontWeight: 900,
                    fontFamily: "'Baloo 2',sans-serif", lineHeight: 1.1 }}>฿1,000</div>
                </div>
              </div>

              {/* ── Feature grid 2-col ── */}
              <div style={{
                display: "grid", gridTemplateColumns: "1fr 1fr",
                gap: "10px 16px", marginBottom: 24,
              }}>
                {[
                  ["owl",       "AI Analysis (Thai)",        "#a78bfa"],
                  ["nav-chart", "Live Portfolio",            "#60a5fa"],
                  ["nav-search","Stock Scanner",             "#5cb85c"],
                  ["coin",      "Gold Tracking",             "#fbbf24"],
                  ["moneybag",  "Valuation & DCF",           "#f87171"],
                  ["nav-target","Goals Tracking",            "#2dd4bf"],
                  ["nav-news",  "News + AI Summary",         "#fb923c"],
                  ["heart",     "Facebook Support",          "#f87171"],
                ].map(([sprite, label, color]) => (
                  <div key={label} style={{
                    display: "flex", alignItems: "center", gap: 8,
                    fontSize: 13, color: "var(--text)", fontWeight: 600,
                  }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: 8, flexShrink: 0,
                      background: `${color}18`, border: `1.5px solid ${color}45`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <img src={px(sprite)} width={14} height={14} alt=""
                        style={{ imageRendering: "pixelated" }} />
                    </div>
                    {label}
                  </div>
                ))}
              </div>

              {/* AI key note */}
              <div style={{
                fontSize: 11, color: "var(--muted)",
                background: "rgba(167,139,250,0.08)",
                border: "1px solid rgba(167,139,250,0.2)",
                borderRadius: 8, padding: "7px 12px",
                marginBottom: 20, lineHeight: 1.6,
              }}>
                🔑 <strong>AI Analysis</strong> ต้องใช้ API key ของตัวเอง (Anthropic / OpenAI / Gemini) — ฟีเจอร์อื่นทั้งหมดใช้ได้ทันที
              </div>

              {/* CTA */}
              <a href="https://promptpay.io/YOUR_PHONE/990" className="btn-green"
                style={{ width: "100%", justifyContent: "center", fontSize: 17 }}>
                <img src={px("moneybag.svg")} width={20} height={20} alt=""
                  style={{ imageRendering: "pixelated" }} />
                ซื้อเลย — ฿990
              </a>

              {/* footer notes */}
              <div style={{ marginTop: 14, fontSize: 12, color: "var(--muted)", textAlign: "center", lineHeight: 1.8 }}>
                ชำระผ่าน PromptPay · ส่งสลิป Facebook · รับไฟล์ภายใน 24h
              </div>
              <div style={{ marginTop: 6, fontSize: 11, color: "var(--muted)", textAlign: "center", lineHeight: 1.7 }}>
                การซื้อถือว่ายอมรับ{" "}
                <a href="#legal" style={{ color: "var(--primary-d)", textDecoration: "underline" }}>EULA</a>
                {" · "}ราคาหุ้น/ทองเพื่อการศึกษา ไม่ใช่คำแนะนำการลงทุน
              </div>
            </div>
          </div>

          {/* social proof under price */}
          <div className="proof-row">
            {[
              { n: "100%", label: "ข้อมูลในเครื่องคุณ",   sprite: "heart" },
              { n: "24h",  label: "ตอบ support",           sprite: "owl" },
              { n: "฿0",   label: "ค่ารายเดือน",           sprite: "coin" },
            ].map(({ n, label, sprite }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div className="proof-num">{n}</div>
                <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600,
                  display: "flex", alignItems: "center", gap: 5, justifyContent: "center", marginTop: 4 }}>
                  <img src={px(sprite)} width={14} height={14} alt=""
                    style={{ imageRendering: "pixelated" }} />
                  {label}
                </div>
              </div>
            ))}
          </div>

          <p style={{ marginTop: 28, fontSize: 13, color: "var(--muted)" }}>
            มีคำถามก่อนซื้อ?{" "}
            <a href="https://facebook.com" style={{ color: "var(--primary-d)", fontWeight: 800, textDecoration: "none" }}>
              ทัก Facebook ได้เลย →
            </a>
          </p>
        </div>
        <GrassDivider fill="#2a2032" />
      </section>

      {/* ═══ FAQ ═══════════════════════════════════════════════════ */}
      <section id="faq" style={{ position: "relative", overflow: "hidden",
        background: "linear-gradient(180deg, #2a2032 0%, #1e1428 100%)", paddingBottom: 0 }}>

        {/* stars sky */}
        {[
          [16, "12%", "8%",  "1.8s"],
          [12, "22%", "25%", "2.3s"],
          [14, "8%",  "55%", "1.5s"],
          [10, "35%", "70%", "2.7s"],
          [18, "18%", "40%", "2s",  "0.5s"],
          [12, "45%", "15%", "1.9s","1s"],
          [16, "28%", "80%", "2.2s","0.3s"],
          [10, "55%", "90%", "3s",  "0.7s"],
          [14, "15%", "65%", "1.7s","1.5s"],
          [12, "40%", "35%", "2.4s","0.9s"],
        ].map(([size, top, left, dur, delay = "0s"], i) => (
          <D key={i} name="sparkle" size={size} top={top} left={left}
            anim={`twinkle ${dur} infinite ${delay}`} />
        ))}

        <D name="moon"    size={56}  top={28}  right={64}
          anim="float 10s ease-in-out infinite"
          filter="drop-shadow(0 0 16px rgba(255,230,100,0.5))" />
        <D name="star"    size={22}  top="38%" right="8%"  anim="twinkle 1.7s infinite 0.4s" />
        <D name="star"    size={16}  top="55%" left="8%"   anim="twinkle 2s infinite 1.2s" />
        <D name="lantern" size={40}  bottom="10%" left="3%"
          anim="sway 4s ease-in-out infinite"
          filter="drop-shadow(0 0 10px rgba(255,180,60,0.6))" />
        <D name="lantern" size={36}  bottom="10%" right="4%"
          anim="sway 4s ease-in-out infinite 1.5s"
          filter="drop-shadow(0 0 10px rgba(255,180,60,0.6))" />
        <D name="campfire" size={44} bottom="5%" left="40%"
          anim="pulse-glow 2s infinite" />

        <div style={{ maxWidth: 720, margin: "0 auto", padding: "84px 24px 80px",
          position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div className="badge" style={{ marginBottom: 16,
              background: "rgba(255,157,108,0.12)", borderColor: "var(--primary)", color: "#ffb894" }}>
              <img src={px("owl.svg")} width={13} height={13} alt=""
                style={{ imageRendering: "pixelated" }} />
              FAQ
            </div>
            <h2 style={{ fontSize: "clamp(26px,4vw,40px)", fontWeight: 900, color: "#f5e0c8" }}>
              คำถามที่พบบ่อย
            </h2>
            <p style={{ color: "#9a7a60", fontSize: 14, marginTop: 10 }}>
              ยังมีคำถามอื่น? ทัก Facebook ได้เลย
            </p>
          </div>

          <div style={{ background: "rgba(255,255,255,0.04)",
            border: "1.5px solid rgba(255,255,255,0.1)",
            borderRadius: 22, padding: "4px 28px" }}>
            {FAQS.map(({ q, a }, idx) => (
              <DarkFaqItem key={q} q={q} a={a} last={idx === FAQS.length - 1} />
            ))}
          </div>
        </div>

        <GrassDivider flip fill="var(--primary)" />
      </section>

      {/* ═══ CTA ═══════════════════════════════════════════════════ */}
      <section style={{
        position: "relative", overflow: "hidden",
        background: "linear-gradient(135deg, #ff9d6c 0%, #ff7043 60%, #ff9d6c 100%)",
        padding: "80px 24px",
        textAlign: "center",
      }}>
        {/* lots of decos */}
        <D name="piggy"    size={88}  top={16}  left="7%"   anim="bob 2.5s ease-in-out infinite" />
        <D name="moneybag" size={60}  top={20}  right="7%"  anim="bob 3s ease-in-out infinite 0.4s" />
        <D name="coin"     size={34}  bottom={24} left="14%" anim="spin-bob 2.8s infinite" />
        <D name="coin"     size={26}  top="55%" left="22%"  anim="spin-bob 3.5s infinite 0.5s" />
        <D name="coin"     size={28}  bottom={28} right="12%" anim="spin-bob 3.2s infinite 1s" />
        <D name="sparkle"  size={22}  top="25%" left="30%"  anim="twinkle 2s infinite" />
        <D name="sparkle"  size={18}  top="40%" right="25%" anim="twinkle 2.4s infinite 0.5s" />
        <D name="sparkle"  size={24}  top="20%" right="40%" anim="twinkle 1.8s infinite 1.2s" />
        <D name="star"     size={26}  bottom={32} right="18%" anim="twinkle 1.7s infinite" />
        <D name="star"     size={18}  top="35%" left="42%"  anim="twinkle 2.2s infinite 0.8s" />
        <D name="crystal"  size={40}  bottom={20} left="28%"
          anim="bob 3.5s ease-in-out infinite"
          filter="drop-shadow(0 0 10px rgba(255,255,255,0.6))" opacity={0.7} />
        <D name="ff-sword" size={44}  top="30%" right="4%"
          anim="sway 5s ease-in-out infinite" opacity={0.6} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
            <img src={px("piggy.svg")} width={64} height={64} alt=""
              style={{ imageRendering: "pixelated", animation: "bob 2.5s ease-in-out infinite" }} />
          </div>
          <h2 style={{ fontSize: "clamp(28px,5vw,50px)", fontWeight: 900, color: "white",
            marginBottom: 16, textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
            พร้อมยกระดับการลงทุนหรือยัง?
          </h2>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.88)", marginBottom: 40,
            maxWidth: 480, margin: "0 auto 40px" }}>
            จ่ายครั้งเดียว ฿990 · ใช้ได้ตลอด · ไม่มีรายเดือน<br />
            <span style={{ fontSize: 14, opacity: 0.75 }}>AI ภาษาไทย ราคาสด ครบทุกฟีเจอร์</span>
          </p>
          <a href="#pricing" className="btn-outline"
            style={{ background: "white", fontSize: 19, padding: "15px 40px",
              boxShadow: "0 6px 0 var(--primary-d), 0 10px 24px rgba(0,0,0,0.15)" }}>
            <img src={px("piggy.svg")} width={24} height={24} alt=""
              style={{ imageRendering: "pixelated" }} />
            ซื้อเลยวันนี้ — ฿990
          </a>
          <p style={{ marginTop: 16, fontSize: 13, color: "rgba(255,255,255,0.65)" }}>
            มีคำถาม? ทัก Facebook ได้เลย · ตอบใน 24h
          </p>
        </div>
      </section>

      {/* ═══ FOOTER ════════════════════════════════════════════════ */}
      <footer style={{ background: "#1a0e06", borderTop: "2px solid #2e1a08" }}>
        {/* mini night scene */}
        <div style={{ position: "relative", height: 60, overflow: "hidden",
          borderBottom: "2px solid #2e1a08" }}>
          <D name="moon"     size={32}  top={8}   right={80}
            filter="drop-shadow(0 0 8px rgba(255,230,100,0.4))" opacity={0.8} />
          <D name="sparkle"  size={12}  top={12}  left="15%"  anim="twinkle 1.8s infinite" />
          <D name="sparkle"  size={10}  top={20}  left="40%"  anim="twinkle 2.3s infinite 0.5s" />
          <D name="sparkle"  size={12}  top={10}  right="30%" anim="twinkle 2s infinite 1s" />
          <D name="campfire" size={32}  top={22}  left="50%"
            anim="pulse-glow 2s infinite" />
          <D name="piggy"    size={28}  top={28}  left="46%"  anim="bob 2.5s ease-in-out infinite" />
          <D name="tree"     size={40}  top={14}  left={8}    opacity={0.4} />
          <D name="tree"     size={34}  top={18}  right={12}  opacity={0.35} />
          <D name="mushroom" size={22}  top={34}  left="20%"  opacity={0.5} />
          <D name="flower"   size={18}  top={38}  right="22%" opacity={0.5} />
        </div>

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 24px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src={px("logo-piggy.svg")} width={30} height={30} alt=""
              style={{ imageRendering: "pixelated", animation: "bob 3s ease-in-out infinite" }} />
            <div>
              <div style={{ fontFamily: "'Baloo 2',sans-serif", fontWeight: 900,
                color: "#f5e0c8", fontSize: 17 }}>PiggyBank</div>
              <div style={{ fontSize: 11, color: "rgba(245,224,200,0.4)" }}>
                AI Portfolio Manager สำหรับนักลงทุนไทย
              </div>
            </div>
          </div>

          <div style={{ fontSize: 12, color: "rgba(245,224,200,0.35)", textAlign: "center", lineHeight: 1.8 }}>
            © 2025 PiggyBank · สงวนลิขสิทธิ์ · Made with{" "}
            <img src={px("heart.svg")} width={12} height={12} alt="❤"
              style={{ imageRendering: "pixelated", display: "inline" }} />{" "}
            ในไทย
            <br />
            <span style={{ fontSize: 11, opacity: 0.7 }}>
              ข้อมูลราคาเพื่อการศึกษาเท่านั้น · ไม่ใช่คำแนะนำการลงทุน ·{" "}
              <a href="#legal" style={{ color: "rgba(245,224,200,0.5)", textDecoration: "underline" }}>EULA & Privacy</a>
            </span>
          </div>

          <div style={{ display: "flex", gap: 20 }}>
            {[
              { label: "Facebook",  href: "https://facebook.com" },
              { label: "TikTok",    href: "https://tiktok.com" },
              { label: "Instagram", href: "https://instagram.com" },
            ].map(({ label, href }) => (
              <a key={label} href={href} style={{
                color: "rgba(245,224,200,0.4)", textDecoration: "none",
                fontSize: 13, fontWeight: 600,
                transition: "color 0.15s",
              }}
                onMouseEnter={e => e.target.style.color = "var(--primary)"}
                onMouseLeave={e => e.target.style.color = "rgba(245,224,200,0.4)"}
              >{label}</a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
