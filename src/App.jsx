import { useState, useEffect, useCallback, useMemo, useRef } from "react";

// ─────────────────────────────────────────────
// CONSTANTS & DATA
// ─────────────────────────────────────────────

const ROWS = ["A","B","C","D","E","F","G","H"];
const COLS = 10;

const SEAT_TYPES = {
  PREMIUM: { label: "Premium", price: 450, color: "#f59e0b", rows: ["A","B"] },
  STANDARD: { label: "Standard", price: 280, color: "#6366f1", rows: ["C","D","E","F"] },
  ECONOMY: { label: "Economy", price: 180, color: "#22c55e", rows: ["G","H"] },
};

const MOVIES = [
  {
    id: 1,
    title: "Interstellar",
    genre: ["Sci-Fi", "Drama"],
    rating: 8.7,
    duration: "169 min",
    language: "English",
    desc: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&q=80",
    banner: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200&q=80",
    cert: "U/A",
    showtimes: [
      { id: "s1", time: "10:30 AM", hall: "Hall 1 - IMAX", date: "Today" },
      { id: "s2", time: "02:15 PM", hall: "Hall 2 - 4DX", date: "Today" },
      { id: "s3", time: "06:45 PM", hall: "Hall 1 - IMAX", date: "Today" },
      { id: "s4", time: "10:00 PM", hall: "Hall 3 - Dolby", date: "Today" },
    ],
  },
  {
    id: 2,
    title: "Inception",
    genre: ["Thriller", "Sci-Fi"],
    rating: 8.8,
    duration: "148 min",
    language: "English",
    desc: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.",
    poster: "https://images.unsplash.com/photo-1505685296765-3a2736de412f?w=400&q=80",
    banner: "https://images.unsplash.com/photo-1505685296765-3a2736de412f?w=1200&q=80",
    cert: "UA",
    showtimes: [
      { id: "s5", time: "11:00 AM", hall: "Hall 2 - 4DX", date: "Today" },
      { id: "s6", time: "03:00 PM", hall: "Hall 1 - IMAX", date: "Today" },
      { id: "s7", time: "07:30 PM", hall: "Hall 3 - Dolby", date: "Today" },
    ],
  },
  {
    id: 3,
    title: "Dune: Part Two",
    genre: ["Action", "Sci-Fi"],
    rating: 8.5,
    duration: "166 min",
    language: "English / Hindi",
    desc: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80",
    banner: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80",
    cert: "UA",
    showtimes: [
      { id: "s8", time: "09:45 AM", hall: "Hall 1 - IMAX", date: "Today" },
      { id: "s9", time: "01:30 PM", hall: "Hall 2 - 4DX", date: "Today" },
      { id: "s10", time: "05:15 PM", hall: "Hall 1 - IMAX", date: "Today" },
      { id: "s11", time: "09:00 PM", hall: "Hall 3 - Dolby", date: "Today" },
    ],
  },
  {
    id: 4,
    title: "The Dark Knight",
    genre: ["Action", "Crime"],
    rating: 9.0,
    duration: "152 min",
    language: "English",
    desc: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
    poster: "https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=400&q=80",
    banner: "https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=1200&q=80",
    cert: "UA",
    showtimes: [
      { id: "s12", time: "12:00 PM", hall: "Hall 3 - Dolby", date: "Today" },
      { id: "s13", time: "04:00 PM", hall: "Hall 2 - 4DX", date: "Today" },
      { id: "s14", time: "08:30 PM", hall: "Hall 1 - IMAX", date: "Today" },
    ],
  },
  {
    id: 5,
    title: "Oppenheimer",
    genre: ["Drama", "History"],
    rating: 8.9,
    duration: "180 min",
    language: "English",
    desc: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    poster: "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=400&q=80",
    banner: "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=1200&q=80",
    cert: "UA",
    showtimes: [
      { id: "s15", time: "10:00 AM", hall: "Hall 2 - 4DX", date: "Today" },
      { id: "s16", time: "02:00 PM", hall: "Hall 1 - IMAX", date: "Today" },
      { id: "s17", time: "06:00 PM", hall: "Hall 3 - Dolby", date: "Today" },
      { id: "s18", time: "10:30 PM", hall: "Hall 2 - 4DX", date: "Today" },
    ],
  },
  {
    id: 6,
    title: "Avatar: The Way of Water",
    genre: ["Fantasy", "Action"],
    rating: 7.9,
    duration: "192 min",
    language: "English / Hindi",
    desc: "Jake Sully lives with his newfound family on Pandora. When a familiar threat arrives, he must protect them.",
    poster: "https://images.unsplash.com/photo-1583267746897-2cf415887172?w=400&q=80",
    banner: "https://images.unsplash.com/photo-1583267746897-2cf415887172?w=1200&q=80",
    cert: "U",
    showtimes: [
      { id: "s19", time: "11:30 AM", hall: "Hall 1 - IMAX", date: "Today" },
      { id: "s20", time: "03:30 PM", hall: "Hall 3 - Dolby", date: "Today" },
      { id: "s21", time: "07:45 PM", hall: "Hall 2 - 4DX", date: "Today" },
    ],
  },
];

const FOOD_MENU = [
  { id: "f1", name: "Large Popcorn", price: 320, emoji: "🍿", category: "Snacks" },
  { id: "f2", name: "Regular Popcorn", price: 200, emoji: "🍿", category: "Snacks" },
  { id: "f3", name: "Nachos & Salsa", price: 280, emoji: "🌮", category: "Snacks" },
  { id: "f4", name: "Hot Dog", price: 180, emoji: "🌭", category: "Snacks" },
  { id: "f5", name: "Pepsi Large", price: 150, emoji: "🥤", category: "Drinks" },
  { id: "f6", name: "Sprite Regular", price: 120, emoji: "🥤", category: "Drinks" },
  { id: "f7", name: "Water Bottle", price: 40, emoji: "💧", category: "Drinks" },
  { id: "f8", name: "Coffee", price: 160, emoji: "☕", category: "Hot" },
  { id: "f9", name: "Combo: Popcorn + Pepsi", price: 420, emoji: "🎬", category: "Combos" },
  { id: "f10", name: "Mega Combo x2", price: 750, emoji: "🎉", category: "Combos" },
];

// ─────────────────────────────────────────────
// STORAGE
// ─────────────────────────────────────────────

const storage = {
  get: (key, def = null) => {
    try { const d = localStorage.getItem(key); return d ? JSON.parse(d) : def; } catch { return def; }
  },
  set: (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} },
};

// ─────────────────────────────────────────────
// UTILS
// ─────────────────────────────────────────────

function getSeatType(row) {
  for (const [key, val] of Object.entries(SEAT_TYPES)) {
    if (val.rows.includes(row)) return { key, ...val };
  }
  return { key: "ECONOMY", ...SEAT_TYPES.ECONOMY };
}

function generateBookedSeats() {
  const booked = new Set();
  ROWS.forEach(row => {
    for (let col = 1; col <= COLS; col++) {
      if (Math.random() < 0.35) booked.add(`${row}${col}`);
    }
  });
  return booked;
}

// ─────────────────────────────────────────────
// ICONS
// ─────────────────────────────────────────────

const StarIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" stroke="none"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>;
const ClockIcon = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const TicketIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>;
const SearchIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>;
const ArrowLeftIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>;
const FilmIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="17" y1="7" x2="22" y2="7"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="2" y1="17" x2="7" y2="17"/></svg>;
const CheckIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>;
const PlusIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const MinusIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const LogOutIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
const DownloadIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;

// ─────────────────────────────────────────────
// GLOBAL STYLES
// ─────────────────────────────────────────────

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
    :root{
      --bg:#080b14;--surface:#0f1423;--surface2:#161c2e;--surface3:#1c2440;
      --border:rgba(255,255,255,0.06);--border2:rgba(255,255,255,0.12);
      --accent:#e85d26;--accent2:#ff7a45;--gold:#f59e0b;
      --text:#f0f2ff;--muted:#7c8aaa;--muted2:#4a5470;
      --success:#22c55e;--danger:#ef4444;
      --font-display:'Syne',sans-serif;--font-body:'DM Sans',sans-serif;
      --r:12px;--r2:18px;--r3:24px;
    }
    body{background:var(--bg);color:var(--text);font-family:var(--font-body);min-height:100vh;}
    input,button,select{font-family:var(--font-body);}
    ::-webkit-scrollbar{width:4px;}::-webkit-scrollbar-track{background:transparent;}::-webkit-scrollbar-thumb{background:var(--border2);border-radius:4px;}
    .card{background:var(--surface);border:1px solid var(--border);border-radius:var(--r2);}
    .card-hover{transition:all .25s;cursor:pointer;}
    .card-hover:hover{border-color:var(--border2);transform:translateY(-3px);box-shadow:0 20px 48px rgba(0,0,0,.5);}
    .tag{display:inline-flex;align-items:center;padding:3px 10px;background:var(--surface3);border:1px solid var(--border);border-radius:100px;font-size:12px;color:var(--muted);font-weight:500;}
    .sp-input{width:100%;background:var(--surface2);border:1px solid var(--border2);border-radius:var(--r);color:var(--text);font-size:15px;padding:12px 16px;outline:none;transition:border-color .2s;}
    .sp-input:focus{border-color:var(--accent);}
    .sp-input::placeholder{color:var(--muted2);}
    .btn-primary{background:linear-gradient(135deg,var(--accent) 0%,var(--accent2) 100%);color:white;border:none;padding:12px 28px;border-radius:var(--r);font-size:15px;font-weight:500;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:8px;}
    .btn-primary:hover{transform:translateY(-1px);box-shadow:0 8px 24px rgba(232,93,38,.4);}
    .btn-primary:active{transform:translateY(0);}
    .btn-primary:disabled{opacity:.4;cursor:not-allowed;transform:none;box-shadow:none;}
    .btn-ghost{background:transparent;color:var(--muted);border:1px solid var(--border2);padding:10px 20px;border-radius:var(--r);font-size:14px;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:8px;}
    .btn-ghost:hover{color:var(--text);background:var(--surface2);}
    .btn-icon{background:var(--surface2);border:1px solid var(--border);color:var(--muted);width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s;}
    .btn-icon:hover{color:var(--text);border-color:var(--border2);background:var(--surface3);}
    .scroll-x{overflow-x:auto;scrollbar-width:none;}.scroll-x::-webkit-scrollbar{display:none;}
    @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes scaleIn{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:scale(1)}}
    @keyframes ticketEntrance{0%{opacity:0;transform:scale(.8) rotateX(15deg)}100%{opacity:1;transform:scale(1) rotateX(0)}}
    @keyframes spin{to{transform:rotate(360deg)}}
    .anim-fade-up{animation:fadeUp .4s ease both;}
    .anim-fade-in{animation:fadeIn .3s ease both;}
    .anim-scale-in{animation:scaleIn .3s ease both;}
  `}</style>
);

// ─────────────────────────────────────────────
// TOAST
// ─────────────────────────────────────────────

function useToast() {
  const [toasts, setToasts] = useState([]);
  const show = useCallback((msg, type = "info") => {
    const id = Date.now();
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3200);
  }, []);
  return { toasts, show };
}

function Toasts({ toasts }) {
  return (
    <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, display: "flex", flexDirection: "column", gap: 10 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: t.type === "success" ? "#15803d" : t.type === "error" ? "#b91c1c" : "#1c2440",
          color: "#fff", padding: "12px 20px", borderRadius: 12, fontSize: 14, fontWeight: 500,
          boxShadow: "0 8px 24px rgba(0,0,0,.5)", animation: "scaleIn .2s ease",
          maxWidth: 320, border: "1px solid rgba(255,255,255,.1)",
        }}>{t.msg}</div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// LOGIN PAGE
// ─────────────────────────────────────────────

function LoginPage({ onLogin }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleNext = () => { if (name.trim().length > 1) setStep(2); };
  const handleLogin = async () => {
    if (!phone.match(/^\d{10}$/)) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    onLogin({ name: name.trim(), phone });
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: "var(--bg)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -200, left: -200, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(232,93,38,.12) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -300, right: -200, width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle,rgba(129,140,248,.08) 0%,transparent 70%)", pointerEvents: "none" }} />

      {/* Form side */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 60 }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: "center", marginBottom: 12 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg,var(--accent),var(--accent2))", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(232,93,38,.4)" }}>
              <FilmIcon />
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>ScreenPass</span>
          </div>
          <p style={{ color: "var(--muted)", fontSize: 15 }}>Your premium movie booking experience</p>
        </div>

        <div style={{ width: "100%", maxWidth: 420 }}>
          <div className="card anim-fade-up" style={{ padding: 40 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
              {step === 1 ? "What's your name?" : "Verify your number"}
            </h2>
            <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>
              {step === 1 ? "Let's personalize your experience" : "Enter your 10-digit mobile number"}
            </p>
            {step === 1 ? (
              <>
                <input className="sp-input" placeholder="e.g. Arjun Singh" value={name} autoFocus
                  onChange={e => setName(e.target.value)} onKeyDown={e => e.key === "Enter" && handleNext()}
                  style={{ marginBottom: 20 }} />
                <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={handleNext} disabled={name.trim().length < 2}>Continue →</button>
              </>
            ) : (
              <>
                <input className="sp-input" placeholder="10-digit mobile number" value={phone} autoFocus maxLength={10}
                  onChange={e => setPhone(e.target.value.replace(/\D/g, ""))} onKeyDown={e => e.key === "Enter" && handleLogin()}
                  style={{ marginBottom: 20 }} />
                <div style={{ display: "flex", gap: 12 }}>
                  <button className="btn-ghost" onClick={() => setStep(1)}>← Back</button>
                  <button className="btn-primary" style={{ flex: 1, justifyContent: "center" }} onClick={handleLogin}
                    disabled={!phone.match(/^\d{10}$/) || loading}>
                    {loading ? "Signing in..." : `Welcome, ${name.split(" ")[0]}!`}
                  </button>
                </div>
              </>
            )}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "center", flexWrap: "wrap" }}>
            {["IMAX & 4DX", "Seat Selection", "Digital Tickets", "Food Pre-Order"].map(f => (
              <span key={f} className="tag">{f}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Showcase side */}
      <div style={{ width: 400, background: "var(--surface)", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ padding: "28px 28px 16px", borderBottom: "1px solid var(--border)" }}>
          <p style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1.5 }}>Now Showing</p>
        </div>
        {MOVIES.slice(0, 5).map((m, i) => (
          <div key={m.id} style={{
            display: "flex", gap: 14, padding: "14px 28px",
            borderBottom: "1px solid var(--border)",
            animation: `fadeUp .4s ${i * .1}s ease both`, opacity: 0,
          }}>
            <img src={m.poster} alt={m.title} style={{ width: 52, height: 72, objectFit: "cover", borderRadius: 8, flexShrink: 0 }} />
            <div style={{ overflow: "hidden" }}>
              <p style={{ fontWeight: 600, fontSize: 15, marginBottom: 4, fontFamily: "var(--font-display)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.title}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 6 }}>
                <StarIcon /><span style={{ fontSize: 13, color: "var(--gold)", fontWeight: 600 }}>{m.rating}</span>
                <span style={{ color: "var(--muted)", fontSize: 12 }}>· {m.duration}</span>
              </div>
              <div style={{ display: "flex", gap: 5 }}>
                {m.genre.slice(0, 2).map(g => <span key={g} className="tag" style={{ fontSize: 11 }}>{g}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────

function Navbar({ user, activeTab, setActiveTab, onLogout, bookingsCount }) {
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(8,11,20,.92)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid var(--border)",
      padding: "0 32px", display: "flex", alignItems: "center", gap: 16, height: 64,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: 32, cursor: "pointer" }} onClick={() => setActiveTab("home")}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,var(--accent),var(--accent2))", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <FilmIcon />
        </div>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 800, letterSpacing: -0.5 }}>ScreenPass</span>
      </div>
      <div style={{ display: "flex", gap: 4, flex: 1 }}>
        {[{ id: "home", label: "Movies" }, { id: "bookings", label: `My Bookings${bookingsCount ? ` (${bookingsCount})` : ""}` }].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            background: activeTab === tab.id ? "var(--surface2)" : "transparent",
            color: activeTab === tab.id ? "var(--text)" : "var(--muted)",
            border: activeTab === tab.id ? "1px solid var(--border2)" : "1px solid transparent",
            padding: "8px 16px", borderRadius: "var(--r)", fontSize: 14, fontWeight: 500, cursor: "pointer", transition: "all .2s",
          }}>{tab.label}</button>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: "var(--surface2)", borderRadius: "var(--r)", border: "1px solid var(--border)" }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,var(--accent),var(--accent2))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "white" }}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <span style={{ fontSize: 14, fontWeight: 500 }}>{user.name.split(" ")[0]}</span>
        </div>
        <button className="btn-icon" onClick={onLogout} title="Logout"><LogOutIcon /></button>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────
// MOVIES HOME PAGE
// ─────────────────────────────────────────────

function MoviesPage({ onSelectMovie }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const genres = useMemo(() => ["All", ...new Set(MOVIES.flatMap(m => m.genre))], []);
  const filtered = useMemo(() => MOVIES.filter(m =>
    m.title.toLowerCase().includes(search.toLowerCase()) &&
    (filter === "All" || m.genre.includes(filter))
  ), [search, filter]);

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px" }}>
      <div style={{ marginBottom: 48, animation: "fadeUp .5s ease both" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 42, fontWeight: 800, lineHeight: 1.1, marginBottom: 12, letterSpacing: -1 }}>
          What are you watching<br />
          <span style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundImage: "linear-gradient(135deg,var(--accent),var(--accent2))" }}>tonight?</span>
        </h1>
        <p style={{ color: "var(--muted)", fontSize: 16 }}>{MOVIES.length} movies now showing · Delhi, India</p>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 40, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: "1 1 280px" }}>
          <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }}><SearchIcon /></div>
          <input className="sp-input" placeholder="Search movies..." value={search}
            onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 44 }} />
        </div>
        <div className="scroll-x" style={{ display: "flex", gap: 8 }}>
          {genres.map(g => (
            <button key={g} onClick={() => setFilter(g)} style={{
              padding: "10px 18px",
              background: filter === g ? "var(--accent)" : "var(--surface2)",
              color: filter === g ? "white" : "var(--muted)",
              border: `1px solid ${filter === g ? "var(--accent)" : "var(--border)"}`,
              borderRadius: "var(--r)", fontSize: 14, fontWeight: 500,
              cursor: "pointer", whiteSpace: "nowrap", transition: "all .2s",
            }}>{g}</button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: "var(--muted)" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🎬</div>
          <p style={{ fontSize: 18, fontWeight: 500, marginBottom: 8 }}>No movies found</p>
          <p style={{ fontSize: 14 }}>Try a different search or filter</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 24 }}>
          {filtered.map((m, i) => <MovieCard key={m.id} movie={m} index={i} onClick={() => onSelectMovie(m)} />)}
        </div>
      )}
    </div>
  );
}

function MovieCard({ movie: m, index, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div className="card card-hover" onClick={onClick}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ animation: `fadeUp .4s ${index * .06}s ease both`, opacity: 0, overflow: "hidden", transform: hovered ? "translateY(-4px)" : "none", boxShadow: hovered ? "0 20px 48px rgba(0,0,0,.5)" : "none", transition: "all .25s" }}>
      <div style={{ position: "relative", overflow: "hidden" }}>
        <img src={m.poster} alt={m.title} style={{ width: "100%", height: 180, objectFit: "cover", transform: hovered ? "scale(1.05)" : "scale(1)", transition: "transform .4s ease" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(8,11,20,.9) 0%,transparent 50%)" }} />
        <div style={{ position: "absolute", top: 12, right: 12 }}>
          <span style={{ background: "rgba(0,0,0,.7)", backdropFilter: "blur(8px)", padding: "3px 10px", borderRadius: 100, fontSize: 12, fontWeight: 600, color: "white", border: "1px solid rgba(255,255,255,.1)" }}>{m.cert}</span>
        </div>
        <div style={{ position: "absolute", bottom: 12, left: 14, display: "flex", alignItems: "center", gap: 6 }}>
          <StarIcon /><span style={{ fontSize: 14, color: "var(--gold)", fontWeight: 700 }}>{m.rating}</span>
        </div>
      </div>
      <div style={{ padding: "16px 18px 20px" }}>
        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, marginBottom: 6, letterSpacing: -0.3 }}>{m.title}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, color: "var(--muted)", fontSize: 13 }}>
          <ClockIcon /><span>{m.duration}</span><span>·</span><span>{m.language}</span>
        </div>
        <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
          {m.genre.map(g => <span key={g} className="tag" style={{ fontSize: 12 }}>{g}</span>)}
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {m.showtimes.slice(0, 3).map(s => (
            <div key={s.id} style={{ padding: "6px 12px", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13, fontWeight: 500 }}>{s.time}</div>
          ))}
          {m.showtimes.length > 3 && (
            <div style={{ padding: "6px 12px", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13, color: "var(--muted)" }}>+{m.showtimes.length - 3}</div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MOVIE DETAIL
// ─────────────────────────────────────────────

function MovieDetailPage({ movie, onBack, onSelectShowtime }) {
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  return (
    <div style={{ animation: "fadeIn .3s ease" }}>
      <div style={{ position: "relative", height: 380, overflow: "hidden" }}>
        <img src={movie.banner} alt={movie.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,var(--bg) 20%,rgba(8,11,20,.3) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right,var(--bg) 0%,transparent 50%)" }} />
        <button className="btn-ghost" onClick={onBack} style={{ position: "absolute", top: 24, left: 32, backdropFilter: "blur(12px)", background: "rgba(0,0,0,.4)", border: "1px solid rgba(255,255,255,.1)" }}>
          <ArrowLeftIcon /> Back
        </button>
      </div>

      <div style={{ maxWidth: 1200, margin: "-120px auto 0", padding: "0 32px 60px", position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 48, alignItems: "start" }}>
          <img src={movie.poster} alt={movie.title} style={{ width: "100%", borderRadius: 16, boxShadow: "0 24px 64px rgba(0,0,0,.7)", border: "1px solid var(--border2)" }} />
          <div style={{ paddingTop: 20 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
              {movie.genre.map(g => <span key={g} className="tag">{g}</span>)}
              <span className="tag" style={{ background: "rgba(232,93,38,.15)", borderColor: "rgba(232,93,38,.3)", color: "var(--accent2)" }}>{movie.cert}</span>
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 800, marginBottom: 16, letterSpacing: -1, lineHeight: 1.1 }}>{movie.title}</h1>
            <div style={{ display: "flex", gap: 24, marginBottom: 20, color: "var(--muted)", fontSize: 15 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><StarIcon /><span style={{ color: "var(--gold)", fontWeight: 700 }}>{movie.rating}</span></span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><ClockIcon />{movie.duration}</span>
              <span>{movie.language}</span>
            </div>
            <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.7, maxWidth: 600, marginBottom: 40 }}>{movie.desc}</p>

            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, marginBottom: 20 }}>Select Showtime</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 12, marginBottom: 32 }}>
              {movie.showtimes.map(s => (
                <div key={s.id} onClick={() => setSelectedShowtime(s)} style={{
                  padding: "16px 18px",
                  background: selectedShowtime?.id === s.id ? "rgba(232,93,38,.12)" : "var(--surface)",
                  border: `1px solid ${selectedShowtime?.id === s.id ? "var(--accent)" : "var(--border)"}`,
                  borderRadius: "var(--r)", cursor: "pointer", transition: "all .2s",
                }}>
                  <p style={{ fontSize: 18, fontWeight: 700, fontFamily: "var(--font-display)", marginBottom: 4, color: selectedShowtime?.id === s.id ? "var(--accent2)" : "var(--text)" }}>{s.time}</p>
                  <p style={{ fontSize: 13, color: "var(--muted)" }}>{s.hall}</p>
                  <p style={{ fontSize: 12, color: "var(--muted2)", marginTop: 4 }}>{s.date}</p>
                </div>
              ))}
            </div>

            <button className="btn-primary" style={{ padding: "14px 36px", fontSize: 16 }}
              disabled={!selectedShowtime}
              onClick={() => onSelectShowtime(movie, selectedShowtime)}>
              <TicketIcon /> Select Seats
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SEAT SELECTION
// ─────────────────────────────────────────────

function SeatPage({ movie, showtime, onBack, onConfirm, toast }) {
  const bookedSeats = useRef(generateBookedSeats());
  const [selected, setSelected] = useState(new Set());

  const toggleSeat = (sid) => {
    if (bookedSeats.current.has(sid)) return;
    const next = new Set(selected);
    if (next.has(sid)) next.delete(sid);
    else {
      if (next.size >= 8) { toast("Maximum 8 seats per booking", "error"); return; }
      next.add(sid);
    }
    setSelected(next);
  };

  const total = useMemo(() => {
    let sum = 0;
    selected.forEach(sid => { sum += getSeatType(sid[0]).price; });
    return sum;
  }, [selected]);

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 24px 80px", animation: "fadeIn .3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
        <button className="btn-icon" onClick={onBack}><ArrowLeftIcon /></button>
        <div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22 }}>{movie.title}</h2>
          <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 2 }}>{showtime.hall} · {showtime.time} · {showtime.date}</p>
        </div>
      </div>

      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ width: "70%", margin: "0 auto", height: 6, background: "linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent)", borderRadius: 3, marginBottom: 8 }} />
        <p style={{ fontSize: 12, color: "var(--muted)", letterSpacing: 3, textTransform: "uppercase" }}>Screen</p>
      </div>

      <div style={{ overflowX: "auto", paddingBottom: 20 }}>
        <div style={{ minWidth: 560 }}>
          {ROWS.map(row => {
            const type = getSeatType(row);
            return (
              <div key={row} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ width: 20, textAlign: "center", fontSize: 13, color: "var(--muted)", flexShrink: 0 }}>{row}</span>
                <div style={{ display: "flex", gap: 5, flex: 1, justifyContent: "center" }}>
                  {Array.from({ length: COLS }, (_, i) => i + 1).map(col => {
                    const sid = `${row}${col}`;
                    const isBooked = bookedSeats.current.has(sid);
                    const isSel = selected.has(sid);
                    return (
                      <button key={sid} onClick={() => toggleSeat(sid)} title={`${sid} - ₹${type.price}`}
                        style={{
                          width: 34, height: 30, borderRadius: 5, flexShrink: 0,
                          background: isBooked ? "var(--surface3)" : isSel ? type.color : "var(--surface2)",
                          border: `1px solid ${isBooked ? "transparent" : isSel ? type.color : "var(--border)"}`,
                          cursor: isBooked ? "not-allowed" : "pointer",
                          opacity: isBooked ? 0.25 : 1,
                          fontSize: 10, color: isSel ? "#000" : "var(--muted)",
                          transition: "all .12s",
                          transform: isSel ? "scale(1.12)" : "scale(1)",
                          fontWeight: isSel ? 700 : 400,
                        }}>
                        {isBooked ? "" : col}
                      </button>
                    );
                  })}
                </div>
                <span style={{ width: 20, textAlign: "center", fontSize: 13, color: "var(--muted)", flexShrink: 0 }}>{row}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: "flex", gap: 24, justifyContent: "center", margin: "28px 0", flexWrap: "wrap" }}>
        {Object.values(SEAT_TYPES).map(t => (
          <div key={t.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 18, height: 16, borderRadius: 4, background: t.color }} />
            <span style={{ fontSize: 13, color: "var(--muted)" }}>{t.label} · ₹{t.price}</span>
          </div>
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 18, height: 16, borderRadius: 4, background: "var(--surface3)", opacity: 0.3 }} />
          <span style={{ fontSize: 13, color: "var(--muted)" }}>Booked</span>
        </div>
      </div>

      {selected.size > 0 && (
        <div className="card anim-fade-up" style={{
          position: "sticky", bottom: 20,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "16px 24px", border: "1px solid var(--border2)",
          boxShadow: "0 8px 48px rgba(0,0,0,.6)", flexWrap: "wrap", gap: 16,
        }}>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <div>
              <p style={{ color: "var(--muted)", fontSize: 12, marginBottom: 2 }}>Seats</p>
              <p style={{ fontWeight: 600, fontSize: 14 }}>{[...selected].sort().join(", ")}</p>
            </div>
            <div>
              <p style={{ color: "var(--muted)", fontSize: 12, marginBottom: 2 }}>Count</p>
              <p style={{ fontWeight: 600, fontSize: 14 }}>{selected.size}</p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ textAlign: "right" }}>
              <p style={{ color: "var(--muted)", fontSize: 12 }}>Subtotal</p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800 }}>₹{total.toLocaleString()}</p>
            </div>
            <button className="btn-primary" style={{ padding: "12px 28px" }} onClick={() => onConfirm([...selected], total)}>
              Add Food & Pay →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// FOOD PAGE
// ─────────────────────────────────────────────

function FoodPage({ movie, showtime, seats, seatTotal, onBack, onPay }) {
  const [cart, setCart] = useState({});

  const addItem = (id) => setCart(p => ({ ...p, [id]: (p[id] || 0) + 1 }));
  const removeItem = (id) => setCart(p => {
    const n = { ...p };
    if (n[id] <= 1) delete n[id]; else n[id]--;
    return n;
  });

  const foodTotal = useMemo(() =>
    Object.entries(cart).reduce((sum, [id, qty]) => {
      const item = FOOD_MENU.find(f => f.id === id);
      return sum + (item ? item.price * qty : 0);
    }, 0), [cart]);

  const grandTotal = seatTotal + foodTotal;
  const categories = [...new Set(FOOD_MENU.map(f => f.category))];

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 24px 100px", animation: "fadeIn .3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
        <button className="btn-icon" onClick={onBack}><ArrowLeftIcon /></button>
        <div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22 }}>Add Food & Drinks</h2>
          <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 2 }}>Optional — skip if you want</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32 }}>
        <div>
          {categories.map(cat => (
            <div key={cat} style={{ marginBottom: 36 }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, marginBottom: 16, color: "var(--muted)" }}>{cat}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {FOOD_MENU.filter(f => f.category === cat).map(item => (
                  <div key={item.id} className="card" style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ fontSize: 26, flexShrink: 0 }}>{item.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 500, fontSize: 15, marginBottom: 2 }}>{item.name}</p>
                      <p style={{ color: "var(--gold)", fontWeight: 600, fontSize: 14 }}>₹{item.price}</p>
                    </div>
                    {cart[item.id] ? (
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <button onClick={() => removeItem(item.id)} className="btn-icon" style={{ width: 32, height: 32, borderRadius: 8 }}><MinusIcon /></button>
                        <span style={{ fontWeight: 700, fontSize: 16, minWidth: 20, textAlign: "center" }}>{cart[item.id]}</span>
                        <button onClick={() => addItem(item.id)} className="btn-icon" style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid var(--accent)", color: "var(--accent)" }}><PlusIcon /></button>
                      </div>
                    ) : (
                      <button onClick={() => addItem(item.id)} className="btn-ghost" style={{ color: "var(--accent)", borderColor: "var(--accent)", padding: "8px 14px" }}>
                        <PlusIcon /> Add
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={{ position: "sticky", top: 84 }}>
          <div className="card" style={{ padding: "24px 20px" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Order Summary</h3>
            <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: 16, marginBottom: 16 }}>
              <p style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{movie.title}</p>
              <p style={{ color: "var(--muted)", fontSize: 13 }}>{showtime.time} · {showtime.hall}</p>
              <div style={{ marginTop: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 4 }}>
                  <span style={{ color: "var(--muted)" }}>Seats ({seats.length})</span>
                  <span style={{ fontWeight: 500 }}>₹{seatTotal.toLocaleString()}</span>
                </div>
                <p style={{ fontSize: 12, color: "var(--muted2)" }}>{seats.join(", ")}</p>
              </div>
            </div>
            {Object.keys(cart).length > 0 && (
              <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: 16, marginBottom: 16 }}>
                <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 10 }}>Food & Drinks</p>
                {Object.entries(cart).map(([id, qty]) => {
                  const item = FOOD_MENU.find(f => f.id === id);
                  return (
                    <div key={id} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 4 }}>
                      <span style={{ color: "var(--muted)" }}>{item.emoji} {item.name} ×{qty}</span>
                      <span>₹{(item.price * qty).toLocaleString()}</span>
                    </div>
                  );
                })}
              </div>
            )}
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 8 }}>
              <span style={{ color: "var(--muted)" }}>Convenience Fee</span>
              <span>₹{Math.round(grandTotal * 0.03)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, fontWeight: 700, fontFamily: "var(--font-display)", padding: "16px 0 0", borderTop: "1px solid var(--border)" }}>
              <span>Total</span>
              <span style={{ color: "var(--accent2)" }}>₹{Math.round(grandTotal * 1.03).toLocaleString()}</span>
            </div>
            <button className="btn-primary" style={{ width: "100%", marginTop: 20, padding: "14px", fontSize: 16, justifyContent: "center" }}
              onClick={() => onPay(cart, Math.round(grandTotal * 1.03))}>
              Pay Now →
            </button>
            <button className="btn-ghost" style={{ width: "100%", marginTop: 10, justifyContent: "center" }}
              onClick={() => onPay({}, Math.round(seatTotal * 1.03))}>
              Skip Food — Pay ₹{Math.round(seatTotal * 1.03).toLocaleString()}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PAYMENT PAGE
// ─────────────────────────────────────────────

function PaymentPage({ total, onSuccess }) {
  const [step, setStep] = useState("method");
  const [method, setMethod] = useState("upi");

  const pay = async () => {
    setStep("processing");
    await new Promise(r => setTimeout(r, 2200));
    setStep("done");
    await new Promise(r => setTimeout(r, 700));
    onSuccess();
  };

  if (step === "processing") return (
    <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
      <div style={{ width: 64, height: 64, borderRadius: "50%", border: "3px solid var(--border2)", borderTop: "3px solid var(--accent)", animation: "spin .8s linear infinite" }} />
      <p style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700 }}>Processing Payment...</p>
      <p style={{ color: "var(--muted)", fontSize: 14 }}>Please don't close this window</p>
    </div>
  );

  if (step === "done") return (
    <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
      <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(34,197,94,.15)", border: "2px solid var(--success)", display: "flex", alignItems: "center", justifyContent: "center", animation: "scaleIn .4s ease" }}>
        <CheckIcon />
      </div>
      <p style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, color: "var(--success)" }}>Payment Successful!</p>
    </div>
  );

  return (
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "48px 24px", animation: "fadeUp .4s ease" }}>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Complete Payment</h2>
      <p style={{ color: "var(--muted)", marginBottom: 36 }}>Total: <strong style={{ color: "var(--text)", fontSize: 18 }}>₹{total.toLocaleString()}</strong></p>
      <div style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap" }}>
        {[{ id: "upi", label: "UPI / GPay" }, { id: "card", label: "Credit / Debit" }, { id: "wallet", label: "Wallet" }].map(m => (
          <button key={m.id} onClick={() => setMethod(m.id)} style={{
            flex: 1, minWidth: 110, padding: "12px 16px",
            background: method === m.id ? "rgba(232,93,38,.12)" : "var(--surface)",
            border: `1px solid ${method === m.id ? "var(--accent)" : "var(--border)"}`,
            borderRadius: "var(--r)", color: method === m.id ? "var(--accent2)" : "var(--muted)",
            fontWeight: 500, fontSize: 14, cursor: "pointer", transition: "all .2s",
          }}>{m.label}</button>
        ))}
      </div>
      <div className="card" style={{ padding: 24, marginBottom: 24 }}>
        {method === "upi" && <input className="sp-input" placeholder="yourname@upi or phone number" />}
        {method === "card" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <input className="sp-input" placeholder="Card Number" maxLength={19} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <input className="sp-input" placeholder="MM / YY" />
              <input className="sp-input" placeholder="CVV" maxLength={3} />
            </div>
            <input className="sp-input" placeholder="Cardholder Name" />
          </div>
        )}
        {method === "wallet" && (
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {["Paytm", "PhonePe", "Amazon Pay", "FreeCharge"].map(w => (
              <button key={w} className="btn-ghost" style={{ flex: "1 1 100px", justifyContent: "center" }}>{w}</button>
            ))}
          </div>
        )}
      </div>
      <button className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 16, justifyContent: "center" }} onClick={pay}>
        Pay ₹{total.toLocaleString()} →
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// TICKET PAGE
// ─────────────────────────────────────────────

function TicketPage({ booking, onHome }) {
  const { movie, showtime, seats, total } = booking;
  const bookingId = `SP${Date.now().toString(36).toUpperCase().slice(-8)}`;

  return (
    <div style={{ maxWidth: 500, margin: "0 auto", padding: "48px 24px 80px", animation: "ticketEntrance .6s cubic-bezier(.34,1.56,.64,1) both" }}>
      <div style={{ textAlign: "center", marginBottom: 36 }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(34,197,94,.12)", border: "2px solid var(--success)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
          <CheckIcon />
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 800, marginBottom: 8 }}>Booking Confirmed!</h1>
        <p style={{ color: "var(--muted)", fontSize: 15 }}>Your tickets are ready</p>
      </div>

      <div style={{ background: "var(--surface)", border: "1px solid var(--border2)", borderRadius: 24, overflow: "hidden", boxShadow: "0 24px 64px rgba(0,0,0,.5)" }}>
        <div style={{ position: "relative" }}>
          <img src={movie.banner} alt={movie.title} style={{ width: "100%", height: 140, objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,var(--surface) 10%,transparent)" }} />
        </div>
        <div style={{ padding: "0 28px 28px" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, marginBottom: 4 }}>{movie.title}</h2>
          <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>{movie.cert} · {movie.duration} · {movie.language}</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            {[
              { label: "Date", value: showtime.date },
              { label: "Time", value: showtime.time },
              { label: "Venue", value: showtime.hall },
              { label: "Seats", value: seats.join(", ") },
            ].map(({ label, value }) => (
              <div key={label}>
                <p style={{ color: "var(--muted2)", fontSize: 12, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4 }}>{label}</p>
                <p style={{ fontWeight: 600, fontSize: 14 }}>{value}</p>
              </div>
            ))}
          </div>

          {/* Ticket notch divider */}
          <div style={{ position: "relative", margin: "24px -28px", borderTop: "1px dashed var(--border2)" }}>
            <div style={{ position: "absolute", left: -1, top: "50%", transform: "translateY(-50%)", width: 20, height: 20, borderRadius: "50%", background: "var(--bg)", border: "1px solid var(--border2)", borderLeft: "none" }} />
            <div style={{ position: "absolute", right: -1, top: "50%", transform: "translateY(-50%)", width: 20, height: 20, borderRadius: "50%", background: "var(--bg)", border: "1px solid var(--border2)", borderRight: "none" }} />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ color: "var(--muted2)", fontSize: 12, letterSpacing: 0.8, marginBottom: 4 }}>BOOKING ID</p>
              <p style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 16, letterSpacing: 2, color: "var(--accent2)" }}>{bookingId}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ color: "var(--muted2)", fontSize: 12, marginBottom: 4 }}>TOTAL PAID</p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 800 }}>₹{total.toLocaleString()}</p>
            </div>
          </div>

          {/* QR Code placeholder */}
          <div style={{ marginTop: 24, textAlign: "center" }}>
            <div style={{ width: 96, height: 96, margin: "0 auto", background: "white", borderRadius: 10, padding: 8, display: "grid", gridTemplateColumns: "repeat(8,1fr)", gap: 1.5 }}>
              {Array.from({ length: 64 }, (_, i) => (
                <div key={i} style={{ borderRadius: 1, background: Math.random() > 0.45 ? "#111" : "transparent" }} />
              ))}
            </div>
            <p style={{ color: "var(--muted2)", fontSize: 11, marginTop: 8 }}>Show at cinema entrance</p>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
        <button className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>
          <DownloadIcon /> Download
        </button>
        <button className="btn-primary" style={{ flex: 1, justifyContent: "center" }} onClick={onHome}>
          Back to Movies
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MY BOOKINGS PAGE
// ─────────────────────────────────────────────

function BookingsPage({ bookings }) {
  if (bookings.length === 0) return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: "80px 24px", textAlign: "center" }}>
      <div style={{ fontSize: 64, marginBottom: 24 }}>🎟️</div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 700, marginBottom: 12 }}>No bookings yet</h2>
      <p style={{ color: "var(--muted)", fontSize: 15 }}>Your confirmed tickets will appear here</p>
    </div>
  );

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px 80px" }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 800, marginBottom: 8 }}>My Bookings</h1>
      <p style={{ color: "var(--muted)", marginBottom: 40 }}>{bookings.length} booking{bookings.length > 1 ? "s" : ""}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {[...bookings].reverse().map((b, i) => {
          const bId = `SP${(b.timestamp || Date.now()).toString(36).toUpperCase().slice(-8)}`;
          return (
            <div key={i} className="card" style={{ display: "flex", overflow: "hidden", animation: `fadeUp .4s ${i * .07}s ease both`, opacity: 0 }}>
              <img src={b.movie.poster} alt={b.movie.title} style={{ width: 90, objectFit: "cover", flexShrink: 0 }} />
              <div style={{ flex: 1, padding: "18px 20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, marginBottom: 3 }}>{b.movie.title}</h3>
                    <p style={{ color: "var(--muted)", fontSize: 13 }}>{b.showtime.hall}</p>
                  </div>
                  <span style={{ background: "rgba(34,197,94,.12)", border: "1px solid rgba(34,197,94,.3)", color: "var(--success)", padding: "4px 12px", borderRadius: 100, fontSize: 12, fontWeight: 600, flexShrink: 0 }}>Confirmed</span>
                </div>
                <div style={{ display: "flex", gap: 20, color: "var(--muted)", fontSize: 13, marginBottom: 12 }}>
                  <span>{b.showtime.date} · {b.showtime.time}</span>
                  <span>Seats: {b.seats.join(", ")}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "monospace", color: "var(--muted2)", fontSize: 12, letterSpacing: 1 }}>{bId}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>₹{(b.total || 0).toLocaleString()}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────

export default function App() {
  const [user, setUser] = useState(() => storage.get("sp_user"));
  const [bookings, setBookings] = useState(() => storage.get("sp_bookings", []));
  const [activeTab, setActiveTab] = useState("home");
  const { toasts, show: toast } = useToast();

  const [flow, setFlow] = useState("home");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seatTotal, setSeatTotal] = useState(0);
  const [payTotal, setPayTotal] = useState(0);
  const [lastBooking, setLastBooking] = useState(null);

  useEffect(() => { storage.set("sp_bookings", bookings); }, [bookings]);
  useEffect(() => { if (user) storage.set("sp_user", user); }, [user]);

  const handleLogin = (userData) => {
    setUser(userData);
    toast(`Welcome, ${userData.name.split(" ")[0]}! 🎬`, "success");
  };

  const handleLogout = () => {
    setUser(null); setFlow("home");
    storage.set("sp_user", null);
  };

  const handleSelectShowtime = (movie, showtime) => {
    setSelectedMovie(movie); setSelectedShowtime(showtime); setFlow("seats");
  };

  const handleSeatConfirm = (seats, total) => {
    setSelectedSeats(seats); setSeatTotal(total); setFlow("food");
  };

  const handlePay = (foodCart, total) => {
    setPayTotal(total); setFlow("payment");
  };

  const handlePaySuccess = () => {
    const booking = { movie: selectedMovie, showtime: selectedShowtime, seats: selectedSeats, total: payTotal, user: user.name, timestamp: Date.now() };
    setLastBooking(booking);
    setBookings(p => [...p, booking]);
    setFlow("ticket");
    toast("Booking confirmed! 🎉", "success");
  };

  const goHome = () => {
    setFlow("home"); setActiveTab("home");
    setSelectedMovie(null); setSelectedShowtime(null); setSelectedSeats([]);
  };

  if (!user) return (
    <>
      <GlobalStyle />
      <LoginPage onLogin={handleLogin} />
      <Toasts toasts={toasts} />
    </>
  );

  const renderContent = () => {
    if (activeTab === "bookings") return <BookingsPage bookings={bookings} />;
    switch (flow) {
      case "detail": return <MovieDetailPage movie={selectedMovie} onBack={() => setFlow("home")} onSelectShowtime={handleSelectShowtime} />;
      case "seats": return <SeatPage movie={selectedMovie} showtime={selectedShowtime} onBack={() => setFlow("detail")} onConfirm={handleSeatConfirm} toast={toast} />;
      case "food": return <FoodPage movie={selectedMovie} showtime={selectedShowtime} seats={selectedSeats} seatTotal={seatTotal} onBack={() => setFlow("seats")} onPay={handlePay} />;
      case "payment": return <PaymentPage total={payTotal} onSuccess={handlePaySuccess} />;
      case "ticket": return <TicketPage booking={lastBooking} onHome={goHome} />;
      default: return <MoviesPage onSelectMovie={m => { setSelectedMovie(m); setFlow("detail"); }} />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <GlobalStyle />
      <Navbar user={user} activeTab={activeTab}
        setActiveTab={tab => { setActiveTab(tab); if (tab === "home") setFlow("home"); }}
        onLogout={handleLogout} bookingsCount={bookings.length} />
      {renderContent()}
      <Toasts toasts={toasts} />
    </div>
  );
}